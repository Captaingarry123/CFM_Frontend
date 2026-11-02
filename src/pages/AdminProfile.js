import React, { useMemo, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import FixedSidebar from '../components/FixedSidebar';
import UnifiedProfileCard from '../components/UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../components/buildRankProfileInfoCards';
import './vessel/DailyCrewList.css';

const formatRole = (role) => {
  if (!role) return 'Admin';
  const map = { super_admin: 'Super Admin', admin: 'Admin', moderator: 'Moderator' };
  return map[role] || role;
};

const AdminProfile = () => {
  const { user, userType, logout, setUser } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const navigate = useNavigate();
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState('');
  const [bannerPreviewUrl, setBannerPreviewUrl] = useState('');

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

  const uploadAsset = async (endpoint, fieldName, file, successMessage, setUploading, applyResponse) => {
    if (!file || !validateImageFile(file)) return;

    const previewUrl = URL.createObjectURL(file);
    if (fieldName === 'avatar') {
      setAvatarPreviewUrl(previewUrl);
    } else {
      setBannerPreviewUrl(previewUrl);
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append(fieldName, file);
      const response = await api.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success(successMessage);

      if (typeof applyResponse === 'function') {
        applyResponse(response.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || `Failed to upload ${fieldName}`);
    } finally {
      if (fieldName === 'avatar') {
        setAvatarPreviewUrl('');
      } else {
        setBannerPreviewUrl('');
      }
      if (previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
      setUploading(false);
    }
  };

  const roleLabel = formatRole(user?.role);
  const statusActive = user?.isActive !== false;
  const displayName = user?.fullName || user?.username || 'Admin User';
  const displayAvatarUrl = avatarPreviewUrl || user?.profileImageUrl || '';
  const displayBannerUrl = bannerPreviewUrl || user?.profileBannerUrl || '';

  const stats = useMemo(() => ([
    { value: roleLabel, label: 'Access Role', icon: 'fa-solid fa-user-shield' },
    { value: statusActive ? 'Live' : 'Paused', label: 'Account Status', icon: 'fa-solid fa-circle-check' },
    { value: user?.profileImageUrl ? 'Set' : 'Add', label: 'Profile Photo', icon: 'fa-solid fa-camera' },
    { value: user?.createdAt ? new Date(user.createdAt).getFullYear() : '—', label: 'Member Since', icon: 'fa-solid fa-calendar' }
  ]), [roleLabel, statusActive, user?.createdAt, user?.profileImageUrl]);

  const infoCards = useMemo(() => buildRankProfileInfoCards({
    user,
    displayName,
    displayRole: roleLabel,
    portalName: 'Admin',
    loginRole: user?.role || 'admin',
    accessLevel: 'Administration',
    departmentDefault: 'Administration',
    companyFallback: 'CFM Group',
  }), [displayName, roleLabel, user]);

  if (userType !== 'admin') return null;

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders: []
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img src="/logo_dex.png?v=2" alt="DexCentral" className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3" />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">CFM Group Admin</h1>
        </div>
      }
    >
      <div className="w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6">
        <div className="max-w-[1600px] mx-auto">
          <UnifiedProfileCard
            displayName={displayName}
            roleLabel={roleLabel}
            subtitle={rankProfileSubtitle('Admin', 'Administration')}
            statusActive={statusActive}
            chips={['Admin']}
            profileImageUrl={displayAvatarUrl}
            profileBannerUrl={displayBannerUrl}
            stats={stats}
            infoCards={infoCards}
            avatarUploading={avatarUploading}
            bannerUploading={bannerUploading}
            onAvatarFileSelect={(file) => uploadAsset(
              '/admin/profile/avatar',
              'avatar',
              file,
              'Profile image updated',
              setAvatarUploading,
              (data) => {
                setUser((prev) => ({
                  ...(prev || {}),
                  profileImageUrl: data?.profileImageUrl || null,
                }));
              }
            )}
            onBannerFileSelect={(file) => uploadAsset(
              '/admin/profile/banner',
              'banner',
              file,
              'Profile banner updated',
              setBannerUploading,
              (data) => {
                setUser((prev) => ({
                  ...(prev || {}),
                  profileBannerUrl: data?.profileBannerUrl || null,
                }));
              }
            )}
            onPredefinedBannerSelect={async (bannerUrl) => {
              try {
                setBannerUploading(true);
                const response = await api.post('/admin/profile/banner-predefined', { bannerUrl });
                setUser((prev) => ({
                  ...(prev || {}),
                  profileBannerUrl: response.data?.profileBannerUrl || bannerUrl,
                }));
                toast.success('Profile banner updated');
              } catch (err) {
                toast.error(err.response?.data?.message || 'Failed to update banner');
              } finally {
                setBannerUploading(false);
              }
            }}
            secondaryActionLabel="Settings"
            onSecondaryAction={() => navigate('/admin/settings')}
          />
        </div>
      </div>
    </PageLayout>
  );
};

export default AdminProfile;
