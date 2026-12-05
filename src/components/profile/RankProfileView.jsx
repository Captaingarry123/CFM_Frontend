import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import UnifiedProfileCard from '../UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../buildRankProfileInfoCards';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';

/**
 * Shared "My profile" page for rank portals.
 *
 * Replaces the per-portal copies (CrewingAssistantProfileView, CrewingOfficerProfileView,
 * SuperintendentProfileView). Portal differences are passed as props.
 *
 * @param {string}   portalName    e.g. 'Crewing Officer'
 * @param {string}   loginRole     e.g. 'crewing-officer'
 * @param {string}   department    e.g. 'HR / Crewing'
 * @param {string}   defaultRole   fallback role label when the user has no designation
 * @param {string[]} chips         chips shown under the name
 * @param {Array|Function} stats   stat tiles, or (user) => stat tiles
 * @param {Function} [onOpenSettings] secondary action; defaults to the change-password page
 */
const RankProfileView = ({
  portalName,
  loginRole,
  department = 'HR / Crewing',
  defaultRole,
  chips,
  stats,
  onOpenSettings,
}) => {
  const { user, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.staffName || user?.fullName || user?.contactPerson || portalName;
  const displayRole = user?.staffDesignation || user?.designation || defaultRole || portalName;

  const statTiles = useMemo(
    () => (typeof stats === 'function' ? stats(user) : stats || []),
    [stats, user]
  );

  const infoCards = useMemo(() => buildRankProfileInfoCards({
    user,
    displayName,
    displayRole,
    portalName,
    loginRole,
    accessLevel: department,
    departmentDefault: department,
  }), [displayName, displayRole, user, portalName, loginRole, department]);

  const upload = async (path, field, file, message, nextKey) => {
    const formData = new FormData();
    formData.append(field, file);
    const { data } = await api.post(path, formData);
    if (data?.[nextKey]) {
      setUser((prev) => ({ ...(prev || {}), [nextKey]: data[nextKey] }));
      toast.success(message);
    }
  };

  return (
    <UnifiedProfileCard
      displayName={displayName}
      roleLabel={displayRole}
      subtitle={rankProfileSubtitle(portalName, department)}
      statusActive={user?.isActive !== false}
      chips={chips}
      profileImageUrl={user?.profileImageUrl || user?.photoUrl || ''}
      profileBannerUrl={user?.profileBannerUrl || ''}
      stats={statTiles}
      infoCards={infoCards}
      onAvatarFileSelect={(file) => upload('/client/profile/avatar', 'avatar', file, 'Profile photo updated', 'profileImageUrl').catch((err) => toast.error(err.response?.data?.message || 'Error uploading image'))}
      onBannerFileSelect={(file) => upload('/client/profile/banner', 'banner', file, 'Profile banner updated', 'profileBannerUrl').catch((err) => toast.error(err.response?.data?.message || 'Error uploading banner'))}
      onPredefinedBannerSelect={async (bannerUrl) => {
        try {
          await api.post('/client/profile/banner-predefined', { bannerUrl });
          setUser((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }));
          toast.success('Profile banner updated');
          if (typeof checkAuthStatus === 'function') await checkAuthStatus();
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to update banner');
        }
      }}
      secondaryActionLabel="Password"
      onSecondaryAction={() => (onOpenSettings ? onOpenSettings() : navigate('/client/change-password'))}
    />
  );
};

export default RankProfileView;
