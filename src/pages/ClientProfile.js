import React, { useState, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSidebar } from '../contexts/SidebarContext';
import { api } from '../utils/api';
import toast from 'react-hot-toast';
import { User, Camera, Mail, Building, Shield, Calendar, LogIn, BadgeCheck } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import ClientSidebar from '../components/ClientSidebar';
import { usePortal } from '../contexts/PortalContext';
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
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return;
    }
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('avatar', file);
      await api.post('/client/profile/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Profile image updated');
      await checkAuthStatus();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  if (userType !== 'client' && userType !== 'operation') return null;

  const { Sidebar = ClientSidebar } = usePortal();

  const profileImageUrl = user?.profileImageUrl;

  return (
    <PageLayout
      sidebarComponent={Sidebar}
      sidebarProps={{ sidebarOpen, setSidebarOpen, user, logout }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img src="/Crewdex.png?v=1" alt="Crewdex" className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3" />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Client Portal</h1>
        </div>
      }
    >
      <div className="w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6">
        <div className="max-w-[1600px] mx-auto space-y-8">
          <div className="premium-vessel-header mb-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
              <div className="header-title-section">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                    <User className="h-7 w-7 text-sky-400" />
                  </div>
                  <h1 className="text-white">MY PROFILE</h1>
                </div>
                <p className="text-slate-400 font-medium">Manage your account and profile photo</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 sm:p-8">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/gif,image/webp"
                className="hidden"
                onChange={handleFileChange}
              />
              <button
                type="button"
                onClick={handleAvatarClick}
                disabled={uploading}
                className="relative flex-shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 hover:border-sky-300 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
              >
                <div className="w-full h-full flex items-center justify-center rounded-full overflow-hidden">
                  {profileImageUrl ? (
                    <img src={profileImageUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
                  ) : (
                    <User className="h-14 w-14 sm:h-16 sm:w-16 text-slate-400" />
                  )}
                </div>
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-full">
                  <Camera className="h-7 w-7 text-white" />
                </span>
                {uploading && (
                  <span className="absolute inset-0 flex items-center justify-center bg-slate-900/60 rounded-full">
                    <span className="animate-spin rounded-full h-7 w-7 border-2 border-white border-t-transparent" />
                  </span>
                )}
              </button>
              <div className="flex-1 min-w-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <User className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Full Name</span>
                      <p className="font-semibold text-slate-800 mt-0.5">{user?.contactPerson || user?.fullName || 'Client User'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <Building className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Company</span>
                      <p className="font-semibold text-slate-800 mt-0.5">{user?.companyName || user?.company?.name || '—'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 sm:col-span-2">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Email</span>
                      <p className="font-medium text-slate-700 mt-0.5">{user?.email || '—'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Role</span>
                      <p className="font-semibold text-slate-800 mt-0.5">{formatRole(user?.role)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <BadgeCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Account Status</span>
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium mt-0.5 ${user?.isActive !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                        {user?.isActive !== false ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <LogIn className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Last Login</span>
                      <p className="font-medium text-slate-700 mt-0.5">{formatDate(user?.lastLogin)}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block">Member Since</span>
                      <p className="font-medium text-slate-700 mt-0.5">{formatDate(user?.createdAt)}</p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAvatarClick}
                  disabled={uploading}
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-60 transition-colors shadow-lg shadow-sky-500/30"
                >
                  <Camera className="h-4 w-4" />
                  {profileImageUrl ? 'Change Photo' : 'Upload Photo'}
                </button>
                <p className="text-xs text-slate-500 mt-4 max-w-md">
                  Click the photo or &quot;Upload Photo&quot; to set your profile image. It will appear in the sidebar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default ClientProfile;
