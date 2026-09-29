import React, { useMemo, useRef, useState } from 'react';
import { resolveProfileMediaUrl } from '../utils/profileImage';
import ProfileAvatarImage from './common/ProfileAvatarImage';
/* UnifiedProfileCard.css loaded once via App.js (fixed order) */

const predefinedBanners = [
  { id: 1, name: 'Crystal Coast Aerial', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80' },
  { id: 2, name: 'Deep Sea Horizon', url: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1600&q=80' },
  { id: 3, name: 'Tropical Island Shore', url: 'https://images.unsplash.com/photo-1506929194757-81d7017f5499?auto=format&fit=crop&w=1600&q=80' },
  { id: 4, name: 'Sunset Marine Voyage', url: 'https://images.unsplash.com/photo-1517373116369-9bdb8ccddedc?auto=format&fit=crop&w=1600&q=80' },
  { id: 5, name: 'Golden Sand Serenity', url: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1600&q=80' },
  { id: 6, name: 'Modern Cruise Liner', url: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1600&q=80' },
  { id: 7, name: 'Turquoise Bay Morning', url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1600&q=80' },
  { id: 8, name: 'Coastal Lighthouse', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80' },
  { id: 9, name: 'Azure Marine Reef', url: 'https://images.unsplash.com/photo-1544551763-47a0170c923f?auto=format&fit=crop&w=1600&q=80' },
  { id: 10, name: 'Luxury Yacht Deck', url: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1600&q=80' },
  { id: 11, name: 'Rocky Cliff Coast', url: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=1600&q=80' },
  { id: 12, name: 'Pacific Blue Waves', url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1600&q=80' }
];

const normalizeStatValue = (value) => {
  if (value === null || value === undefined || value === '') return '—';
  return value;
};

const UnifiedProfileCard = ({
  displayName,
  roleLabel,
  subtitle = 'Manage your account details and profile settings',
  statusActive = true,
  profileImageUrl,
  profileBannerUrl,
  stats = [],
  infoCards = [],
  avatarUploading = false,
  bannerUploading = false,
  onAvatarFileSelect,
  onBannerFileSelect,
  onPredefinedBannerSelect,
  secondaryActionLabel,
  onSecondaryAction
}) => {
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);

  const isBlobAvatar = profileImageUrl?.startsWith('blob:');

  const resolvedProfileBannerUrl = useMemo(() => {
    if (!profileBannerUrl) return '';
    if (profileBannerUrl.startsWith('blob:')) {
      return profileBannerUrl;
    }
    return resolveProfileMediaUrl(profileBannerUrl);
  }, [profileBannerUrl]);

  const displayInitials = useMemo(() => {
    const source = String(displayName || 'U').trim();
    const initials = source
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
    return initials || 'U';
  }, [displayName]);

  const canEditBanner = Boolean(onBannerFileSelect || onPredefinedBannerSelect);
  const secondaryIcon = /back/i.test(String(secondaryActionLabel || ''))
    ? 'fa-solid fa-arrow-left'
    : 'fa-solid fa-gear';

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !onAvatarFileSelect) {
      event.target.value = '';
      return;
    }

    await onAvatarFileSelect(file);
    event.target.value = '';
  };

  const handleBannerChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file || !onBannerFileSelect) {
      event.target.value = '';
      return;
    }

    await onBannerFileSelect(file);
    event.target.value = '';
  };

  const handlePredefinedBannerClick = async (bannerUrl) => {
    if (!onPredefinedBannerSelect) return;
    await onPredefinedBannerSelect(bannerUrl);
    setIsBannerPickerOpen(false);
  };

  return (
    <div className="unified-profile-shell">
      <div className="sh">
        <div>
          <h2>My Profile</h2>
          <div className="sub">{subtitle}</div>
        </div>
      </div>

      <div className="card profile-card">
        <div
          className={`profile-banner${resolvedProfileBannerUrl ? ' has-image' : ''}`}
          style={resolvedProfileBannerUrl ? {
            backgroundImage: `url(${resolvedProfileBannerUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          } : undefined}
        >
          {canEditBanner && (
            <div className="banner-actions">
              {onPredefinedBannerSelect && (
                <button
                  type="button"
                  className="banner-edit-btn"
                  onClick={() => setIsBannerPickerOpen((current) => !current)}
                  disabled={bannerUploading}
                >
                  <i className="fa-solid fa-pen"></i> Select Background
                </button>
              )}
              {onBannerFileSelect && (
                <button
                  type="button"
                  className="banner-edit-btn"
                  onClick={() => bannerInputRef.current?.click()}
                  disabled={bannerUploading}
                >
                  <i className="fa-solid fa-camera"></i> Upload
                </button>
              )}
              <input
                type="file"
                ref={bannerInputRef}
                hidden
                accept="image/jpeg,image/png,image/gif,image/webp"
                onChange={handleBannerChange}
              />
            </div>
          )}

          {isBannerPickerOpen && onPredefinedBannerSelect && (
            <div className="banner-picker-popover">
              <div className="picker-header">
                <span>Maritime Themes</span>
                <button type="button" onClick={() => setIsBannerPickerOpen(false)}>
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>
              <div className="picker-grid">
                {predefinedBanners.map((banner) => (
                  <div
                    key={banner.id}
                    className="picker-item"
                    onClick={() => handlePredefinedBannerClick(banner.url)}
                  >
                    <img src={banner.url} alt={banner.name} />
                    <div className="picker-item-label">{banner.name}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="profile-hero">
          <div className="profile-avatar-container" onClick={() => avatarInputRef.current?.click()}>
            <div className="profile-avatar-button">
              {isBlobAvatar ? (
                <img src={profileImageUrl} alt="Profile" className="profile-img-preview" key={profileImageUrl} />
              ) : profileImageUrl ? (
                <ProfileAvatarImage
                  key={profileImageUrl}
                  profileImageUrl={profileImageUrl}
                  alt="Profile"
                  className="profile-img-preview"
                  fallback={<span className="profile-avatar-fallback">{displayInitials}</span>}
                />
              ) : (
                <span className="profile-avatar-fallback">{displayInitials}</span>
              )}
              <div className="avatar-overlay">
                <i className="fa-solid fa-camera"></i>
              </div>
              {avatarUploading && (
                <div className="profile-avatar-loading">
                  <span className="spinner"></span>
                </div>
              )}
            </div>
            <input
              type="file"
              ref={avatarInputRef}
              hidden
              accept="image/jpeg,image/png,image/gif,image/webp"
              onChange={handleAvatarChange}
            />
          </div>

          <div className="profile-summary">
            <div className="profile-summary-head">
              <div>
                <h3>{displayName || 'User'}</h3>
                <div className="profile-role-tag">{roleLabel || 'Portal User'}</div>
              </div>
              <span className={`profile-status-chip ${statusActive ? 'active' : 'inactive'}`}>
                <i className={`fa-solid ${statusActive ? 'fa-circle-check' : 'fa-circle-minus'}`}></i>
                {statusActive ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="profile-action-row">
              <button type="button" className="tbtn pri" onClick={() => avatarInputRef.current?.click()} disabled={avatarUploading}>
                <i className="fa-solid fa-camera"></i> Change Photo
              </button>
              {secondaryActionLabel && onSecondaryAction && (
                <button type="button" className="tbtn" onClick={onSecondaryAction}>
                  <i className={secondaryIcon}></i> {secondaryActionLabel}
                </button>
              )}
            </div>
          </div>
        </div>

        {stats.length > 0 && (
          <div className="profile-stats-row">
            {stats.map((stat) => (
              <div className="profile-stat-tile" key={stat.label}>
                <div className="st-val">{normalizeStatValue(stat.value)}</div>
                <div className="st-lbl">
                  {stat.icon ? <i className={stat.icon}></i> : null}
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {infoCards.length > 0 && (
          <div className="profile-grid">
            {infoCards.map((card) => (
              <div className="profile-info-card" key={card.label}>
                {card.icon ? (
                  <div className="profile-info-icon">
                    <i className={card.icon}></i>
                  </div>
                ) : null}
                <div>
                  <span>{card.label}</span>
                  <strong>{normalizeStatValue(card.value)}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UnifiedProfileCard;
