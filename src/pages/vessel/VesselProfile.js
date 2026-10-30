import React, { useMemo, useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import UnifiedProfileCard from '../../components/UnifiedProfileCard';
import './DailyCrewList.css';

const VesselProfile = () => {
  const { user, userType, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);

  const validateImageFile = (file) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return false;
    }
    return true;
  };

  const uploadAsset = async (endpoint, fieldName, file, successMessage, setUploading) => {
    if (!file || !validateImageFile(file)) return;

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append(fieldName, file);
      await api.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success(successMessage);
      await checkAuthStatus();
    } catch (err) {
      toast.error(err.response?.data?.message || `Failed to upload ${fieldName}`);
    } finally {
      setUploading(false);
    }
  };

  if (userType !== 'vessel') {
    return null;
  }

  const displayName = user?.fullName || 'Vessel User';
  const roleLabel = user?.role || 'Vessel Master';
  const statusActive = user?.isActive !== false;

  const formatDate = (value) => {
    if (!value) return '—';
    try {
      return new Date(value).toLocaleString();
    } catch {
      return '—';
    }
  };

  const stats = useMemo(() => ([
    { value: user?.vessel?.name || '—', label: 'Assigned Vessel', icon: 'fa-solid fa-ship' },
    { value: roleLabel, label: 'Account Role', icon: 'fa-solid fa-user-tie' },
    { value: user?.profileImageUrl ? 'Set' : 'Add', label: 'Profile Photo', icon: 'fa-solid fa-camera' },
    { value: statusActive ? 'Active' : 'Inactive', label: 'Account Status', icon: 'fa-solid fa-circle-check' }
  ]), [roleLabel, statusActive, user?.profileImageUrl, user?.vessel?.name]);

  const infoCards = useMemo(() => ([
    { label: 'Full Name', value: displayName, icon: 'fa-solid fa-user' },
    { label: 'Username / Staff ID', value: user?.loginName || user?.email || '—', icon: 'fa-solid fa-at' },
    { label: 'Email', value: user?.email || '—', icon: 'fa-solid fa-envelope' },
    { label: 'Phone', value: user?.phoneNumber || user?.phone || 'N/A', icon: 'fa-solid fa-phone' },
    { label: 'Company / Department', value: `Vessel Operations / ${user?.vessel?.name || 'Assigned Vessel'}`, icon: 'fa-solid fa-building' },
    { label: 'Designation', value: roleLabel, icon: 'fa-solid fa-crown' },
    { label: 'Member Since', value: formatDate(user?.createdAt), icon: 'fa-solid fa-calendar' },
    { label: 'Last Login', value: formatDate(user?.lastLogin), icon: 'fa-solid fa-clock-rotate-left' }
  ]), [displayName, roleLabel, user?.createdAt, user?.email, user?.lastLogin, user?.loginName, user?.phone, user?.phoneNumber, user?.vessel?.name]);

  return (
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
      <div className="max-w-[1600px] mx-auto">
        <UnifiedProfileCard
          displayName={displayName}
          roleLabel={roleLabel}
          statusActive={statusActive}
          chips={['Vessel']}
          profileImageUrl={user?.profileImageUrl}
          profileBannerUrl={user?.profileBannerUrl}
          stats={stats}
          infoCards={infoCards}
          avatarUploading={avatarUploading}
          bannerUploading={bannerUploading}
          onAvatarFileSelect={(file) => uploadAsset('/vessel/profile/avatar', 'avatar', file, 'Profile image updated', setAvatarUploading)}
          onBannerFileSelect={(file) => uploadAsset('/vessel/profile/banner', 'banner', file, 'Profile banner updated', setBannerUploading)}
          onPredefinedBannerSelect={async (bannerUrl) => {
            try {
              setBannerUploading(true);
              await api.post('/vessel/profile/banner-predefined', { bannerUrl });
              toast.success('Profile banner updated');
              await checkAuthStatus();
            } catch (err) {
              toast.error(err.response?.data?.message || 'Failed to update banner');
            } finally {
              setBannerUploading(false);
            }
          }}
          secondaryActionLabel="Dashboard"
          onSecondaryAction={() => navigate('/vessel/dashboard')}
        />
      </div>
    </div>
  );
};

export default VesselProfile;
