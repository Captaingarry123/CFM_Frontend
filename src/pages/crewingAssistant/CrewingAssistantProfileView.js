import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../utils/api';

const PREDEFINED_BANNERS = [
  { id: 1, name: 'Deep Sea', url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80' },
  { id: 2, name: 'Sunset Marine', url: 'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?auto=format&fit=crop&q=80' },
  { id: 3, name: 'Ocean Blueprint', url: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80' },
  { id: 4, name: 'Vessel Night', url: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80' },
];

const getInitials = (name) => {
  const parts = String(name || 'CA').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || 'CA').toUpperCase();
};

const CrewingAssistantProfileView = ({ onOpenSettings }) => {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [localAvatarUrl, setLocalAvatarUrl] = useState('');
  const [localBannerUrl, setLocalBannerUrl] = useState('');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);

  const displayName = user?.staffName || user?.fullName || user?.contactPerson || 'Crewing Assistant';
  const displayRole = user?.staffDesignation || user?.designation || 'Crewing Coordinator — L9';
  const displayInitials = getInitials(displayName);
  const profileImageUrl = localAvatarUrl || user?.profileImageUrl || user?.photoUrl || '';
  const profileEmail = user?.email || '—';
  const profilePhone = user?.phone || user?.phoneNumber || user?.mobile || user?.contactNumber || '—';
  const profileCompany = user?.companyName || user?.company?.name || user?.department || '—';
  const profileUsername = user?.username || user?.loginName || user?.staffId || user?.employeeId || '—';
  const profileStatusLabel = user?.isActive !== false ? 'Active' : 'Inactive';
  const profileMemberSinceDisplay = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString()
    : '—';
  const profileLastLoginDisplay = user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : '—';

  useEffect(() => {
    setLocalAvatarUrl(user?.profileImageUrl || user?.photoUrl || '');
    setLocalBannerUrl(user?.profileBannerUrl || '');
  }, [user?.profileImageUrl, user?.photoUrl, user?.profileBannerUrl, user?._id]);

  const validateProfileImage = (file) => {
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

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !validateProfileImage(file)) return;
    const formData = new FormData();
    formData.append('avatar', file);
    try {
      const resp = await api.post('/client/profile/avatar', formData);
      const data = resp.data;
      if (data.profileImageUrl) {
        setLocalAvatarUrl(data.profileImageUrl);
        setUser((prev) => ({ ...(prev || {}), profileImageUrl: data.profileImageUrl }));
        toast.success('Profile photo updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading image');
    }
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !validateProfileImage(file)) return;
    const formData = new FormData();
    formData.append('banner', file);
    try {
      const resp = await api.post('/client/profile/banner', formData);
      const data = resp.data;
      if (data.profileBannerUrl) {
        setLocalBannerUrl(data.profileBannerUrl);
        setUser((prev) => ({ ...(prev || {}), profileBannerUrl: data.profileBannerUrl }));
        setIsBannerPickerOpen(false);
        toast.success('Profile banner updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading banner');
    }
  };

  const selectPredefinedBanner = async (url) => {
    try {
      await api.post('/client/profile/banner-predefined', { bannerUrl: url });
      setLocalBannerUrl(url);
      setUser((prev) => ({ ...(prev || {}), profileBannerUrl: url }));
      setIsBannerPickerOpen(false);
      toast.success('Profile banner updated');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update banner');
    }
  };

  const stats = useMemo(
    () => [
      { value: 12, label: 'Pending Tasks', icon: 'fa-solid fa-list-check' },
      { value: 22, label: 'Docs Expiring (30d)', icon: 'fa-solid fa-clock' },
      { value: 5, label: 'Active Crew Changes', icon: 'fa-solid fa-right-left' },
      { value: '94%', label: 'Compliance Score', icon: 'fa-solid fa-clipboard-check' },
    ],
    []
  );

  return (
    <div className="ca-profile-view">
      <div className="ca-profile-header">
        <div>
          <h2>My Profile</h2>
          <div className="ca-profile-sub">Manage your account details and profile settings</div>
        </div>
      </div>

      <div className="ca-profile-card">
        <div
          className="ca-profile-banner"
          style={{
            backgroundImage: localBannerUrl ? `url(${localBannerUrl})` : 'none',
          }}
        >
          <div className="ca-banner-actions">
            <button type="button" className="ca-banner-edit-btn" onClick={() => setIsBannerPickerOpen((o) => !o)}>
              <i className="fa-solid fa-pen" /> Select Background
            </button>
            <button type="button" className="ca-banner-edit-btn" onClick={() => bannerInputRef.current?.click()}>
              <i className="fa-solid fa-camera" /> Upload
            </button>
            <input type="file" ref={bannerInputRef} hidden accept="image/*" onChange={handleBannerUpload} />
          </div>

          {isBannerPickerOpen && (
            <div className="ca-banner-picker">
              <div className="ca-banner-picker-header">
                <span>Maritime Themes</span>
                <button type="button" onClick={() => setIsBannerPickerOpen(false)} aria-label="Close picker">
                  <i className="fa-solid fa-times" />
                </button>
              </div>
              <div className="ca-banner-picker-grid">
                {PREDEFINED_BANNERS.map((b) => (
                  <button
                    type="button"
                    key={b.id}
                    className="ca-banner-picker-item"
                    onClick={() => selectPredefinedBanner(b.url)}
                  >
                    <img src={b.url.includes('unsplash.com') ? `${b.url}&w=400` : b.url} alt={b.name} />
                    <div className="ca-banner-picker-label">{b.name}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="ca-profile-hero">
          <div
            className="ca-profile-avatar-wrap"
            onClick={() => avatarInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                avatarInputRef.current?.click();
              }
            }}
            title="Change profile photo"
          >
            <div className="ca-profile-avatar">
              {profileImageUrl ? (
                <img src={profileImageUrl} alt={displayName} />
              ) : (
                <span className="ca-profile-avatar-initials">{displayInitials}</span>
              )}
              <div className="ca-profile-avatar-overlay">
                <i className="fa-solid fa-camera" />
              </div>
            </div>
            <input type="file" ref={avatarInputRef} hidden accept="image/*" onChange={handleAvatarUpload} />
          </div>

          <div className="ca-profile-summary">
            <div className="ca-profile-summary-head">
              <div>
                <h3>{displayName}</h3>
                <div className="ca-profile-role-tag">{displayRole}</div>
              </div>
              <span className={`ca-profile-status-chip ${user?.isActive !== false ? 'active' : 'inactive'}`}>
                <i className="fa-solid fa-circle-check" /> {profileStatusLabel}
              </span>
            </div>
            <div className="ca-profile-action-row">
              <button
                type="button"
                className="ca-tbtn ca-tbtn-p"
                onClick={() => avatarInputRef.current?.click()}
              >
                <i className="fa-solid fa-camera" /> Change Photo
              </button>
              <button
                type="button"
                className="ca-tbtn ca-tbtn-s"
                onClick={() => (onOpenSettings ? onOpenSettings() : navigate('/client/change-password'))}
              >
                <i className="fa-solid fa-gear" /> Settings
              </button>
            </div>
          </div>
        </div>

        <div className="ca-profile-stats-row">
          {stats.map((stat) => (
            <div key={stat.label} className="ca-profile-stat-tile">
              <div className="ca-profile-stat-val">{stat.value}</div>
              <div className="ca-profile-stat-lbl">
                <i className={stat.icon} /> {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="ca-profile-grid">
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-user" />
            <div>
              <span>Full Name</span>
              <strong>{displayName}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-at" />
            <div>
              <span>Username / Staff ID</span>
              <strong>{profileUsername}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-envelope" />
            <div>
              <span>Email</span>
              <strong>{profileEmail}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-phone" />
            <div>
              <span>Phone</span>
              <strong>{profilePhone}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-building" />
            <div>
              <span>Company / Department</span>
              <strong>{profileCompany}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-crown" />
            <div>
              <span>Designation</span>
              <strong>{displayRole}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-calendar" />
            <div>
              <span>Member Since</span>
              <strong>{profileMemberSinceDisplay}</strong>
            </div>
          </div>
          <div className="ca-profile-info-card">
            <i className="fa-solid fa-clock-rotate-left" />
            <div>
              <span>Last Login</span>
              <strong>{profileLastLoginDisplay}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrewingAssistantProfileView;
