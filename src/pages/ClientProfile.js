import React, { useMemo, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import ClientSidebar from '../components/ClientSidebar';
import { usePortal } from '../contexts/PortalContext';
import UnifiedProfileCard from '../components/UnifiedProfileCard';
import './vessel/DailyCrewList.css';

const formatRole = (role) => {
  if (!role) return 'Client';
  const map = { client: 'Client', operation: 'Operation', super_admin: 'Super Admin', admin: 'Admin' };
  return map[role] || role;
};

const formatDate = (d) => {
  if (!d) return '—';
  try {
    const date = new Date(d);
    return date.toLocaleDateString(undefined, { dateStyle: 'medium' }) + ' ' + date.toLocaleTimeString(undefined, { timeStyle: 'short' });
  } catch {
    return '—';
  }
};

const ClientProfile = () => {
  const { user, userType, logout, checkAuthStatus } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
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

  if (userType !== 'client' && userType !== 'operation') return null;

  const { Sidebar = ClientSidebar, basePath = '/client' } = usePortal();
  const displayName = user?.staffName || user?.contactPerson || user?.fullName || 'Client User';
  const roleLabel = user?.designation || formatRole(userType === 'operation' ? 'operation' : user?.role || 'client');
  const statusActive = user?.isActive !== false;
  const assignedVesselCount = Array.isArray(user?.assignedVessels) ? user.assignedVessels.length : 0;
  const departmentLabel = user?.designation
    ? `${user?.companyName || 'Client'} / ${user.designation}`
    : `${user?.companyName || 'Client'} / Main Account`;

  const stats = useMemo(() => ([
    { value: userType === 'operation' ? 'Operation' : 'Client', label: 'Portal Access', icon: 'fa-solid fa-compass' },
    { value: assignedVesselCount, label: 'Assigned Vessels', icon: 'fa-solid fa-ship' },
    { value: user?.profileImageUrl ? 'Set' : 'Add', label: 'Profile Photo', icon: 'fa-solid fa-camera' },
    { value: statusActive ? 'Active' : 'Inactive', label: 'Account Status', icon: 'fa-solid fa-circle-check' }
  ]), [assignedVesselCount, statusActive, user?.profileImageUrl, userType]);

  const infoCards = useMemo(() => ([
    { label: 'Full Name', value: displayName, icon: 'fa-solid fa-user' },
    { label: 'Username / Staff ID', value: user?.staffId || user?.email || '—', icon: 'fa-solid fa-at' },
    { label: 'Email', value: user?.email || '—', icon: 'fa-solid fa-envelope' },
    { label: 'Phone', value: user?.phoneNumber || user?.phone || 'N/A', icon: 'fa-solid fa-phone' },
    { label: 'Company / Department', value: departmentLabel, icon: 'fa-solid fa-building' },
    { label: 'Designation', value: roleLabel, icon: 'fa-solid fa-crown' },
    { label: 'Member Since', value: formatDate(user?.createdAt), icon: 'fa-solid fa-calendar' },
    { label: 'Last Login', value: formatDate(user?.lastLogin), icon: 'fa-solid fa-clock-rotate-left' }
  ]), [departmentLabel, displayName, roleLabel, user?.createdAt, user?.email, user?.lastLogin, user?.phone, user?.phoneNumber, user?.staffId]);

  return (
    <PageLayout
      sidebarComponent={Sidebar}
      sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img src="/logo_dex.png?v=2" alt="DexCentral" className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3" />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Client Portal</h1>
        </div>
      }
    >
      <div className="w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6">
        <div className="max-w-[1600px] mx-auto">
          <UnifiedProfileCard
            displayName={displayName}
            roleLabel={roleLabel}
            statusActive={statusActive}
            chips={['Client']}
            profileImageUrl={user?.profileImageUrl}
            profileBannerUrl={user?.profileBannerUrl}
            stats={stats}
            infoCards={infoCards}
            avatarUploading={avatarUploading}
            bannerUploading={bannerUploading}
            onAvatarFileSelect={(file) => uploadAsset('/client/profile/avatar', 'avatar', file, 'Profile image updated', setAvatarUploading)}
            onBannerFileSelect={(file) => uploadAsset('/client/profile/banner', 'banner', file, 'Profile banner updated', setBannerUploading)}
            onPredefinedBannerSelect={async (bannerUrl) => {
              try {
                setBannerUploading(true);
                await api.post('/client/profile/banner-predefined', { bannerUrl });
                toast.success('Profile banner updated');
                await checkAuthStatus();
              } catch (err) {
                toast.error(err.response?.data?.message || 'Failed to update banner');
              } finally {
                setBannerUploading(false);
              }
            }}
            secondaryActionLabel="Change Password"
            onSecondaryAction={() => navigate(`${basePath}/change-password`)}
          />
        </div>
      </div>
    </PageLayout>
  );
};

export default ClientProfile;
