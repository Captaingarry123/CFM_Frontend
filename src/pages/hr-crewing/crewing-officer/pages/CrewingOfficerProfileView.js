import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import UnifiedProfileCard from '../../../../components/UnifiedProfileCard';
import { useAuth } from '../../../../contexts/AuthContext';
import { api } from '../../../../utils/api';

const CrewingOfficerProfileView = () => {
  const { user, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const displayName = user?.staffName || user?.fullName || user?.contactPerson || 'Crewing Officer';
  const displayRole = user?.staffDesignation || user?.designation || 'Crewing Officer';

  const stats = useMemo(
    () => [
      { value: 340, label: 'Managed Crew', icon: 'fa-solid fa-users' },
      { value: 8, label: 'Crew Changes Due', icon: 'fa-solid fa-right-left' },
      { value: 28, label: 'Certs Expiring', icon: 'fa-solid fa-certificate' },
      { value: 6, label: 'Active Tasks', icon: 'fa-solid fa-list-check' },
    ],
    []
  );

  const infoCards = useMemo(() => [
    { icon: 'fa-solid fa-user', label: 'Full Name', value: displayName },
    { icon: 'fa-solid fa-at', label: 'Username / Staff ID', value: user?.username || user?.loginName || user?.staffId || user?.employeeId },
    { icon: 'fa-solid fa-envelope', label: 'Email', value: user?.email },
    { icon: 'fa-solid fa-phone', label: 'Phone', value: user?.phone || user?.phoneNumber || user?.mobile },
    { icon: 'fa-solid fa-building', label: 'Company / Department', value: user?.companyName || user?.company?.name || user?.department },
    { icon: 'fa-solid fa-id-badge', label: 'Designation', value: displayRole },
    { icon: 'fa-solid fa-calendar', label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—' },
    { icon: 'fa-solid fa-clock-rotate-left', label: 'Last Login', value: user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : '—' },
  ], [displayName, displayRole, user]);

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
      subtitle="Manage your account details and profile settings"
      statusActive={user?.isActive !== false}
      chips={['HR / Crewing', 'Crewing Officer']}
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
      onSecondaryAction={() => navigate('/client/change-password')}
    />
  );
};

export default CrewingOfficerProfileView;
