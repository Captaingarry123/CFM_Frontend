import React, { useState, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';
import toast from 'react-hot-toast';
import { User, Camera } from 'lucide-react';
import './DailyCrewList.css';

const VesselProfile = () => {
  const { user, userType, logout, checkAuthStatus } = useAuth();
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
      const { data } = await api.post('/vessel/profile/avatar', formData, {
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

  if (userType !== 'vessel') {
    return null;
  }

  const profileImageUrl = user?.profileImageUrl;

  return (
    <div className="daily-crew-list-container p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/50">
      <div className="max-w-[560px] mx-auto">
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
          <div className="p-8">
            <div className="flex flex-col sm:flex-row items-center gap-8">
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
                className="relative flex-shrink-0 rounded-full overflow-hidden bg-slate-100 border-2 border-slate-200 hover:border-sky-300 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
              >
                <div className="w-32 h-32 flex items-center justify-center">
                  {profileImageUrl ? (
                    <img
                      src={profileImageUrl}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="h-16 w-16 text-slate-400" />
                  )}
                </div>
                <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-full">
                  <Camera className="h-8 w-8 text-white" />
                </span>
                {uploading && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                    <span className="animate-spin rounded-full h-8 w-8 border-2 border-white border-t-transparent" />
                  </span>
                )}
              </button>
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-xl font-bold text-slate-900">{user?.fullName || 'Vessel User'}</h2>
                <p className="text-slate-600 font-medium mt-1">{user?.role || 'Vessel Master'}</p>
                <p className="text-sm text-slate-500 mt-1">{user?.email}</p>
                {user?.vessel?.name && (
                  <p className="text-sm text-slate-500 mt-1">Vessel: {user.vessel.name}</p>
                )}
                <button
                  type="button"
                  onClick={handleAvatarClick}
                  disabled={uploading}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 disabled:opacity-60 transition-colors"
                >
                  <Camera className="h-4 w-4" />
                  {profileImageUrl ? 'Change Photo' : 'Upload Photo'}
                </button>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-6 text-center sm:text-left">
              Click the photo or &quot;Upload Photo&quot; to set your profile image. It will appear in the sidebar and persist until you change it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VesselProfile;
