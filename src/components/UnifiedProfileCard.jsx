import React, { useMemo, useRef, useState } from 'react';
import { resolveProfileMediaUrl } from '../utils/profileImage';
import ProfileAvatarImage from './common/ProfileAvatarImage';

const PREDEFINED_BANNERS = [
  { id: 1, name: 'Deep Sea', url: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&q=80' },
  { id: 2, name: 'Sunset Marine', url: 'https://images.unsplash.com/photo-1517315003714-a071486bd9ea?auto=format&fit=crop&q=80' },
  { id: 3, name: 'Ocean Blueprint', url: 'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&q=80' },
  { id: 4, name: 'Vessel Night', url: 'https://images.unsplash.com/photo-1499916078039-922301b0eb9b?auto=format&fit=crop&q=80' },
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
  chips = [],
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
  onSecondaryAction,
  extraActions = [],
  children,
}) => {
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);
  const isBlobAvatar = profileImageUrl?.startsWith('blob:');

  const resolvedProfileBannerUrl = useMemo(() => {
    if (!profileBannerUrl) return '';
    if (profileBannerUrl.startsWith('blob:')) return profileBannerUrl;
    return resolveProfileMediaUrl(profileBannerUrl) || profileBannerUrl;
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
  const canEditAvatar = Boolean(onAvatarFileSelect);
  const secondaryIcon = /back/i.test(String(secondaryActionLabel || ''))
    ? 'fa-solid fa-arrow-left'
    : /password/i.test(String(secondaryActionLabel || ''))
      ? 'fa-solid fa-key'
      : 'fa-solid fa-gear';

  const accountCards = infoCards.slice(0, Math.ceil(infoCards.length / 2));
  const roleCards = infoCards.slice(Math.ceil(infoCards.length / 2));

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !onAvatarFileSelect) return;
    try {
      await onAvatarFileSelect(file);
    } catch (error) {
      console.error('Profile avatar upload failed', error);
    }
  };

  const handleBannerChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !onBannerFileSelect) return;
    try {
      await onBannerFileSelect(file);
    } catch (error) {
      console.error('Profile banner upload failed', error);
    }
  };

  const handlePredefinedBannerClick = async (bannerUrl) => {
    if (!onPredefinedBannerSelect) return;
    try {
      await onPredefinedBannerSelect(bannerUrl);
      setIsBannerPickerOpen(false);
    } catch (error) {
      console.error('Profile banner update failed', error);
    }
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
          style={resolvedProfileBannerUrl ? { backgroundImage: `url(${resolvedProfileBannerUrl})` } : undefined}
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
                  <i className="fa-solid fa-pen" /> Select background
                </button>
              )}
              {onBannerFileSelect && (
                <button
                  type="button"
                  className="banner-edit-btn"
                  onClick={() => bannerInputRef.current?.click()}
                  disabled={bannerUploading}
                >
                  <i className="fa-solid fa-camera" /> Upload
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
                <span>Maritime themes</span>
                <button type="button" onClick={() => setIsBannerPickerOpen(false)} aria-label="Close banner picker">
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>
              <div className="picker-grid">
                {PREDEFINED_BANNERS.map((banner) => (
                  <button
                    key={banner.id}
                    type="button"
                    className="picker-item"
                    onClick={() => handlePredefinedBannerClick(banner.url)}
                  >
                    <img src={`${banner.url}&w=400`} alt={banner.name} />
                    <span className="picker-item-label">{banner.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="profile-hero">
          <div
            className="profile-avatar-container"
            onClick={() => canEditAvatar && avatarInputRef.current?.click()}
            role="presentation"
          >
            <div className="profile-avatar-button">
              {isBlobAvatar ? (
                <img src={profileImageUrl} alt="" className="profile-img-preview" />
              ) : profileImageUrl ? (
                <ProfileAvatarImage
                  profileImageUrl={profileImageUrl}
                  alt=""
                  className="profile-img-preview"
                  fallback={<span className="profile-avatar-fallback">{displayInitials}</span>}
                />
              ) : (
                <span className="profile-avatar-fallback">{displayInitials}</span>
              )}
              {canEditAvatar ? (
                <div className="avatar-overlay">
                  <i className="fa-solid fa-camera" />
                </div>
              ) : null}
              {avatarUploading && (
                <div className="profile-avatar-loading">
                  <span className="spinner" />
                </div>
              )}
            </div>
            {canEditAvatar ? (
              <input
                type="file"
                ref={avatarInputRef}
                hidden
                accept="image/jpeg,image/png,image/gif,image/webp"
                onChange={handleAvatarChange}
              />
            ) : null}
          </div>

          <div className="profile-summary">
            <h3>{displayName || 'User'}</h3>
            <div className="profile-role-tag">{roleLabel || 'Portal User'}</div>
            <div className="profile-chips">
              <span className={`profile-status-chip ${statusActive ? 'active' : 'inactive'}`}>
                {statusActive ? 'Active' : 'Inactive'}
              </span>
              {chips.map((chip) => (
                <span key={chip} className="profile-chip">{chip}</span>
              ))}
            </div>
          </div>

          <div className="profile-action-row">
            {canEditAvatar ? (
              <button type="button" className="tbtn" onClick={() => avatarInputRef.current?.click()} disabled={avatarUploading}>
                <i className="fa-solid fa-camera" /> {avatarUploading ? 'Uploading…' : 'Change photo'}
              </button>
            ) : null}
            {secondaryActionLabel && onSecondaryAction && (
              <button type="button" className="tbtn" onClick={onSecondaryAction}>
                <i className={secondaryIcon} /> {secondaryActionLabel}
              </button>
            )}
            {extraActions.map((action) => (
              action.href ? (
                <a key={action.label} href={action.href} className={`tbtn${action.primary ? ' pri' : ''}`}>
                  {action.icon ? <i className={action.icon} /> : null} {action.label}
                </a>
              ) : (
                <button
                  key={action.label}
                  type="button"
                  className={`tbtn${action.primary ? ' pri' : ''}`}
                  onClick={action.onClick}
                >
                  {action.icon ? <i className={action.icon} /> : null} {action.label}
                </button>
              )
            ))}
          </div>
        </div>
      </div>

      {stats.length > 0 && (
        <div className="profile-stats-row">
          {stats.map((stat) => (
            <div className="profile-stat-tile" key={stat.label}>
              <div className="profile-stat-icon">
                {stat.icon ? <i className={stat.icon} /> : null}
              </div>
              <div>
                <div className="st-val">{normalizeStatValue(stat.value)}</div>
                <div className="st-lbl">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {infoCards.length > 0 && (
        <div className="profile-fact-row">
          <div className="profile-fact-card">
            <h4><i className="fa-solid fa-address-card" /> Account details</h4>
            <div className="profile-grid">
              {accountCards.map((card) => (
                <div className="profile-info-card" key={card.label}>
                  {card.icon ? <i className={card.icon} /> : null}
                  <div>
                    <span>{card.label}</span>
                    <strong>{normalizeStatValue(card.value)}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {roleCards.length > 0 && (
            <div className="profile-fact-card">
              <h4><i className="fa-solid fa-user-shield" /> Role & portal</h4>
              <div className="profile-grid">
                {roleCards.map((card) => (
                  <div className="profile-info-card" key={card.label}>
                    {card.icon ? <i className={card.icon} /> : null}
                    <div>
                      <span>{card.label}</span>
                      <strong>{normalizeStatValue(card.value)}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default UnifiedProfileCard;
