import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import UnifiedProfileCard from '../../../../components/UnifiedProfileCard';
import { useAuth } from '../../../../contexts/AuthContext';
import { api } from '../../../../utils/api';
import ExampleNote from './ExampleNote';
import './PortalMyProfileScreen.css';

export function buildProfileEmail(name) {
  if (!name) return '';
  const slug = name
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .join('');
  return slug ? `${slug}@dexcentral.net` : '';
}

export function buildProfileInitials(name, rank, fallback = '') {
  const src = name || rank || fallback;
  const parts = src.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function profileApiBase(user) {
  const kind = String(user?.userType || user?.type || user?.portalType || '').toLowerCase();
  if (kind === 'admin') return '/admin/profile';
  if (kind === 'vessel') return '/vessel/profile';
  return '/client/profile';
}

const PortalMyProfileScreen = ({
  portalHandlers,
  sessionInfo = {},
  prefix: _prefix,
  screenId = 's-myprofile',
  wrapScreen = true,
  title = 'My Profile',
  bannerSubtitle = 'Crew member profile & assignment details',
  statusLabel = 'Active — On Board',
  iconColor: _iconColor,
  defaultRank,
  defaultNationality = 'Indian',
  employeeId = '',
  cdc = '',
  passport = '',
  seaman = '',
  imo = '9876543',
  flag = 'Marshall Islands',
  vesselClass = '',
  joinedVessel = '01 Mar 2026',
  contractEnd = '01 Sep 2026',
  monthsOnBoard = '3.5',
  reliefDue = 'Not scheduled',
  dutyInfo = null,
  certificates = [],
}) => {
  const { user, setUser } = useAuth();
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);

  const activeTab = portalHandlers?.activeTabs?.myp ?? 0;
  const name = sessionInfo.name || user?.staffName || user?.fullName || user?.contactPerson || '';
  const rank = sessionInfo.rank || defaultRank || user?.staffDesignation || user?.designation || '';
  const vessel = sessionInfo.vessel || user?.vessel?.name || user?.vesselName || '';
  const email = sessionInfo.email || user?.email || buildProfileEmail(name);
  const displayName = name || rank || 'Crew Member';
  const hasDutyTab = Boolean(dutyInfo);
  const contractTabIndex = hasDutyTab ? 3 : 2;
  const canUpload = Boolean(user && (user._id || user.id || user.email));
  const apiBase = profileApiBase(user);
  const statusActive = !/inactive/i.test(String(statusLabel || '')) && user?.isActive !== false;

  const chips = useMemo(() => {
    const next = [];
    if (rank) next.push(rank);
    if (vessel) next.push(vessel);
    if (employeeId) next.push(employeeId);
    return next.slice(0, 3);
  }, [employeeId, rank, vessel]);

  const stats = useMemo(
    () => [
      { value: monthsOnBoard, label: 'Months on board', icon: 'fa-solid fa-clock' },
      { value: certificates.length || '—', label: 'Certificates', icon: 'fa-solid fa-certificate' },
      { value: imo, label: 'IMO', icon: 'fa-solid fa-hashtag' },
      { value: contractEnd, label: 'Contract end', icon: 'fa-solid fa-calendar-check' },
    ],
    [certificates.length, contractEnd, imo, monthsOnBoard]
  );

  const infoCards = useMemo(
    () => [
      { icon: 'fa-solid fa-user', label: 'Full name', value: displayName },
      { icon: 'fa-solid fa-id-badge', label: employeeId ? 'Employee ID' : 'Rank', value: employeeId || rank },
      { icon: 'fa-solid fa-envelope', label: 'Email', value: email },
      { icon: 'fa-solid fa-flag', label: 'Nationality', value: defaultNationality },
      { icon: 'fa-solid fa-passport', label: 'Passport', value: passport },
      { icon: 'fa-solid fa-book', label: 'CDC / Seaman book', value: cdc || seaman },
      { icon: 'fa-solid fa-ship', label: 'Vessel', value: vessel || '—' },
      { icon: 'fa-solid fa-location-dot', label: 'Flag', value: flag },
      { icon: 'fa-solid fa-calendar-plus', label: 'Joined vessel', value: dutyInfo?.joinedVessel || joinedVessel },
      { icon: 'fa-solid fa-hourglass-end', label: 'Relief due', value: reliefDue },
    ],
    [cdc, defaultNationality, displayName, dutyInfo?.joinedVessel, email, employeeId, flag, joinedVessel, passport, rank, reliefDue, seaman, vessel]
  );

  const upload = async (path, field, file, nextKey, setBusy) => {
    setBusy(true);
    try {
      const formData = new FormData();
      formData.append(field, file);
      const { data } = await api.post(path, formData);
      if (data?.[nextKey]) {
        setUser?.((prev) => ({ ...(prev || {}), [nextKey]: data[nextKey] }));
        toast.success('Profile updated');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setBusy(false);
    }
  };

  const card = (
    <UnifiedProfileCard
      displayName={displayName}
      roleLabel={rank || title}
      subtitle={bannerSubtitle}
      statusActive={statusActive}
      chips={chips}
      profileImageUrl={user?.profileImageUrl || user?.photoUrl || ''}
      profileBannerUrl={user?.profileBannerUrl || ''}
      stats={stats}
      infoCards={infoCards}
      avatarUploading={avatarUploading}
      bannerUploading={bannerUploading}
      onAvatarFileSelect={canUpload ? (file) => upload(`${apiBase}/avatar`, 'avatar', file, 'profileImageUrl', setAvatarUploading) : undefined}
      onBannerFileSelect={canUpload ? (file) => upload(`${apiBase}/banner`, 'banner', file, 'profileBannerUrl', setBannerUploading) : undefined}
      onPredefinedBannerSelect={canUpload ? async (bannerUrl) => {
        try {
          setBannerUploading(true);
          await api.post(`${apiBase}/banner-predefined`, { bannerUrl });
          setUser?.((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }));
          toast.success('Profile banner updated');
        } catch (err) {
          toast.error(err.response?.data?.message || 'Failed to update banner');
        } finally {
          setBannerUploading(false);
        }
      } : undefined}
    >
      <div className="card portal-profile-followup">
        <div className="tabs">
          <button
            type="button"
            className={`tb${activeTab === 0 ? ' active' : ''}`}
            onClick={() => portalHandlers?.onTab?.('myp', 0)}
          >
            Personal
          </button>
          <button
            type="button"
            className={`tb${activeTab === 1 ? ' active' : ''}`}
            onClick={() => portalHandlers?.onTab?.('myp', 1)}
          >
            Certificates
          </button>
          {hasDutyTab ? (
            <button
              type="button"
              className={`tb${activeTab === 2 ? ' active' : ''}`}
              onClick={() => portalHandlers?.onTab?.('myp', 2)}
            >
              Watch &amp; Duty
            </button>
          ) : null}
          <button
            type="button"
            className={`tb${activeTab === contractTabIndex ? ' active' : ''}`}
            onClick={() => portalHandlers?.onTab?.('myp', contractTabIndex)}
          >
            Contract
          </button>
        </div>

        <div className={`tp${activeTab === 0 ? ' active' : ''}`}>
          <div className="portal-profile-form-row">
            <div className="portal-profile-field">
              <label>Full Name</label>
              <input type="text" value={name} readOnly />
            </div>
            <div className="portal-profile-field">
              <label>Rank</label>
              <input type="text" value={rank} readOnly />
            </div>
            <div className="portal-profile-field">
              <label>Nationality</label>
              <input type="text" value={defaultNationality} readOnly />
            </div>
            <div className="portal-profile-field">
              <label>Email</label>
              <input type="email" value={email} readOnly />
            </div>
          </div>
          <div className="portal-profile-form-row">
            <div className="portal-profile-field">
              <label>CDC Number</label>
              <input type="text" value={cdc} readOnly />
            </div>
            <div className="portal-profile-field">
              <label>Passport No.</label>
              <input type="text" value={passport} readOnly />
            </div>
            <div className="portal-profile-field">
              <label>Seaman Book</label>
              <input type="text" value={seaman} readOnly />
            </div>
            <div className="portal-profile-field">
              <label>{employeeId ? 'Employee ID' : 'RBAC Role'}</label>
              <input type="text" value={employeeId || rank} readOnly />
            </div>
          </div>
        </div>

        <div className={`tp${activeTab === 1 ? ' active' : ''}`}>
          <table>
            <thead>
              <tr>
                <th>Certificate</th>
                <th>Number</th>
                <th>Issued</th>
                <th>Expiry</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((cert) => (
                <tr key={cert.number || cert.name}>
                  <td>{cert.name}</td>
                  <td>{cert.number}</td>
                  <td>{cert.issued}</td>
                  <td>{cert.expiry}</td>
                  <td>
                    <span className="status status-good">{cert.status || 'Valid'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {hasDutyTab ? (
          <div className={`tp${activeTab === 2 ? ' active' : ''}`}>
            <div className="portal-profile-duty-grid">
              <div className="portal-profile-duty-card">
                <label>Watch Hours</label>
                <span>
                  <i className="fa-solid fa-clock" aria-hidden />
                  {dutyInfo.watchHours}
                </span>
              </div>
              <div className="portal-profile-duty-card">
                <label>Responsibility</label>
                <span>
                  <i className="fa-solid fa-gears" aria-hidden />
                  {dutyInfo.responsibility}
                </span>
              </div>
              <div className="portal-profile-duty-card">
                <label>Reports To</label>
                <span>
                  <i className="fa-solid fa-user-tie" aria-hidden />
                  {dutyInfo.reportsTo}
                </span>
              </div>
              <div className="portal-profile-duty-card">
                <label>Joined Vessel</label>
                <span>
                  <i className="fa-solid fa-calendar-check" aria-hidden />
                  {dutyInfo.joinedVessel || joinedVessel}
                </span>
              </div>
            </div>
          </div>
        ) : null}

        <div className={`tp${activeTab === contractTabIndex ? ' active' : ''}`}>
          <table>
            <tbody>
              <tr>
                <td><strong>Vessel</strong></td>
                <td>{vessel}</td>
              </tr>
              <tr>
                <td><strong>IMO</strong></td>
                <td>{imo}</td>
              </tr>
              <tr>
                <td><strong>Flag</strong></td>
                <td>{flag}</td>
              </tr>
              {vesselClass ? (
                <tr>
                  <td><strong>Class</strong></td>
                  <td>{vesselClass}</td>
                </tr>
              ) : null}
              <tr>
                <td><strong>Joined Vessel</strong></td>
                <td>{joinedVessel}</td>
              </tr>
              <tr>
                <td><strong>Contract End</strong></td>
                <td>{contractEnd}</td>
              </tr>
              <tr>
                <td><strong>Months On Board</strong></td>
                <td>{monthsOnBoard}</td>
              </tr>
              <tr>
                <td><strong>Relief Due</strong></td>
                <td>{reliefDue}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </UnifiedProfileCard>
  );

  if (!wrapScreen) return card;

  return (
    <div
      className={`screen${portalHandlers?.activeScreen === screenId ? ' active' : ''}`}
      id={screenId}
    >
      <ExampleNote>Document numbers, dates, duties and certificates on this page are not yours. Your name comes from your login.</ExampleNote>
      {card}
    </div>
  );
};

export default PortalMyProfileScreen;
