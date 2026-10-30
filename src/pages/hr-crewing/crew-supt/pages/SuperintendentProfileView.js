import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import UnifiedProfileCard from '../../../../components/UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../../../../components/buildRankProfileInfoCards';
import { useAuth } from '../../../../contexts/AuthContext';
import { api } from '../../../../utils/api';

const SuperintendentProfileView = ({ onOpenSettings }) => {
  const { user, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.staffName || user?.fullName || user?.contactPerson || 'Crewing Superintendent';
  const displayRole = user?.staffDesignation || user?.designation || 'Crewing Superintendent';
  const assignedVesselCount = Array.isArray(user?.assignedVessels) ? user.assignedVessels.length : 0;

  const stats = useMemo(
    () => [
      { value: assignedVesselCount, label: 'Assigned Vessels', icon: 'fa-solid fa-ship' },
      { value: 18, label: 'Pending Approvals', icon: 'fa-solid fa-clipboard-check' },
      { value: 9, label: 'Crew Changes', icon: 'fa-solid fa-right-left' },
      { value: 24, label: 'Fleet Vessels', icon: 'fa-solid fa-anchor' },
    ],
    [assignedVesselCount]
  );

  const infoCards = useMemo(() => buildRankProfileInfoCards({
    user,
    displayName,
    displayRole,
    portalName: 'Crewing Superintendent',
    loginRole: 'crewing-superintendent',
    accessLevel: 'HR / Crewing',
    departmentDefault: 'HR / Crewing',
  }), [displayName, displayRole, user]);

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
      subtitle={rankProfileSubtitle('Crewing Superintendent', 'HR / Crewing')}
      statusActive={user?.isActive !== false}
      chips={['HR / Crewing', 'Superintendent']}
      profileImageUrl={user?.profileImageUrl || user?.photoUrl || ''}
      profileBannerUrl={user?.profileBannerUrl || ''}
      stats={stats}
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

export default SuperintendentProfileView;
