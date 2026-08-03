import React, { useMemo, useRef, useState } from 'react';
import './UnifiedProfileCard.css';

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

const chunkFields = (items, size = 4) => {
  const rows = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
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
  const [activeTab, setActiveTab] = useState(0);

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
  const hasStats = stats.length > 0;
  const infoRows = chunkFields(infoCards, 2);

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
      <div className="card profile-card">
        <div
          className={`profile-banner${profileBannerUrl ? ' has-image' : ''}`}
          style={profileBannerUrl ? {
            backgroundImage: `linear-gradient(125deg, rgba(15, 44, 90, 0.82) 0%, rgba(15, 44, 90, 0.55) 45%, rgba(30, 64, 175, 0.35) 100%), url(${profileBannerUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          } : undefined}
        >
          <h3>
            <i className="fa-solid fa-user" aria-hidden />
            My Profile
          </h3>
          <p>{subtitle}</p>

          {canEditBanner && (
            <div className="banner-actions">
              {onPredefinedBannerSelect && (
                <button
                  type="button"
                  className="banner-edit-btn"
                  onClick={() => setIsBannerPickerOpen((current) => !current)}
                  disabled={bannerUploading}
                >
                  <i className="fa-solid fa-pen" /> Select Background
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
                <span>Maritime Themes</span>
                <button type="button" onClick={() => setIsBannerPickerOpen(false)}>
                  <i className="fa-solid fa-times" />
                </button>
              </div>
              <div className="picker-grid">
                {predefinedBanners.map((banner) => (
                  <div
                    key={banner.id}
                    className="picker-item"
                    onClick={() => handlePredefinedBannerClick(banner.url)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handlePredefinedBannerClick(banner.url);
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <img src={banner.url} alt={banner.name} />
                    <div className="picker-item-label">{banner.name}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="profile-body-shell">
          <aside className="profile-side">
            <div
              className="profile-avatar-container"
              onClick={() => onAvatarFileSelect && avatarInputRef.current?.click()}
              role={onAvatarFileSelect ? 'button' : undefined}
              tabIndex={onAvatarFileSelect ? 0 : undefined}
              onKeyDown={(e) => {
                if (!onAvatarFileSelect) return;
                if (e.key === 'Enter' || e.key === ' ') avatarInputRef.current?.click();
              }}
            >
              <div className="profile-avatar-button">
                {profileImageUrl ? (
                  <img src={profileImageUrl} alt="Profile" className="profile-img-preview" />
                ) : (
                  <span className="profile-avatar-fallback">{displayInitials}</span>
                )}
                {onAvatarFileSelect && (
                  <div className="avatar-overlay">
                    <i className="fa-solid fa-camera" />
                  </div>
                )}
                {avatarUploading && (
                  <div className="profile-avatar-loading">
                    <span className="spinner" />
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

            <h4>{displayName || 'User'}</h4>
            <div className="profile-rank">{roleLabel || 'Portal User'}</div>
            <span className={`profile-status-chip ${statusActive ? 'active' : 'inactive'}`}>
              {statusActive ? 'Active' : 'Inactive'}
            </span>

            {stats.length > 0 && (
              <div className="profile-chips">
                {stats.slice(0, 3).map((stat) => (
                  <div className="profile-chip" key={stat.label}>
                    {stat.icon ? <i className={stat.icon} aria-hidden /> : null}
                    <span>
                      <strong>{normalizeStatValue(stat.value)}</strong>
                      {' '}
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="profile-action-row">
              {onAvatarFileSelect && (
                <button
                  type="button"
                  className="tbtn pri"
                  onClick={() => avatarInputRef.current?.click()}
                  disabled={avatarUploading}
                >
                  <i className="fa-solid fa-camera" /> Change Photo
                </button>
              )}
              {secondaryActionLabel && onSecondaryAction && (
                <button type="button" className="tbtn" onClick={onSecondaryAction}>
                  <i className={secondaryIcon} /> {secondaryActionLabel}
                </button>
              )}
            </div>
          </aside>

          <div className="profile-main">
            <div className="profile-tabs">
              <button
                type="button"
                className={`profile-tab${activeTab === 0 ? ' active' : ''}`}
                onClick={() => setActiveTab(0)}
              >
                Account
              </button>
              {hasStats && (
                <button
                  type="button"
                  className={`profile-tab${activeTab === 1 ? ' active' : ''}`}
                  onClick={() => setActiveTab(1)}
                >
                  Overview
                </button>
              )}
            </div>

            <div className={`profile-pane${activeTab === 0 ? ' active' : ''}`}>
              {infoRows.length > 0 ? (
                infoRows.map((row, rowIdx) => (
                  <div className="profile-form-row" key={`info-row-${rowIdx}`}>
                    {row.map((card) => (
                      <div className="profile-field" key={card.label}>
                        <label>{card.label}</label>
                        <div className="profile-field-value">
                          {card.icon ? <i className={card.icon} aria-hidden /> : null}
                          <span>{normalizeStatValue(card.value)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ))
              ) : (
                <p className="profile-empty">No account details available.</p>
              )}
            </div>

            {hasStats && (
              <div className={`profile-pane${activeTab === 1 ? ' active' : ''}`}>
                <div className="profile-duty-grid">
                  {stats.map((stat) => (
                    <div className="profile-duty-card" key={stat.label}>
                      <label>{stat.label}</label>
                      <span>
                        {stat.icon ? <i className={stat.icon} aria-hidden /> : null}
                        {normalizeStatValue(stat.value)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnifiedProfileCard;
