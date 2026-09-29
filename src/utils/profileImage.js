import { API_BASE_URL } from './api';

/**
 * Brand / legacy Crewdex logos must never appear as a user profile photo.
 */
const BRAND_PROFILE_IMAGE_PATTERNS = [
  /logoo(\.|$)/i,
  /crewdex[-_.]?logo/i,
  /\/crewdex\.png(?:\?|$)/i,
  /\/logo_dex\.png(?:\?|$)/i,
  /\/logo-main1\.png(?:\?|$)/i,
  /\/logo\.png(?:\?|$)/i,
  /\/dexcentral\.png(?:\?|$)/i,
  /\/images\/logo\.png(?:\?|$)/i,
  /\/favicon\.ico(?:\?|$)/i,
  /\/darkml\.jpe?g(?:\?|$)/i,
  /powered[-_\s]?by[-_\s]?charter/i,
];

export function sanitizeProfileImageUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  if (BRAND_PROFILE_IMAGE_PATTERNS.some((re) => re.test(trimmed))) {
    return '';
  }
  return trimmed;
}

function isLegacyS3Url(url) {
  return typeof url === 'string' && (/amazonaws\.com/i.test(url) || /\.s3[.-]/i.test(url));
}

function isDatabaseProfileMediaUrl(url) {
  return typeof url === 'string' && url.includes('/media/profile-image');
}

function isExternalProfileUrl(url) {
  if (!url || isDatabaseProfileMediaUrl(url) || isLegacyS3Url(url)) return false;
  return /^https?:\/\//i.test(url);
}

function appendAuthToMediaUrl(baseUrl, { token, cacheBust } = {}) {
  try {
    const parsed = new URL(
      baseUrl,
      typeof window !== 'undefined' ? window.location.origin : 'http://localhost'
    );

    const authToken = token ?? (typeof localStorage !== 'undefined' ? localStorage.getItem('token') : '');
    if (authToken) {
      parsed.searchParams.set('token', authToken);
    }
    if (cacheBust) {
      parsed.searchParams.set('t', String(cacheBust));
    }

    return parsed.toString();
  } catch {
    return baseUrl;
  }
}

/**
 * Resolve a stored profile media reference to a browser-loadable URL.
 * Images are stored in MongoDB and streamed via /api/media/profile-image.
 */
export function resolveProfileMediaUrl(url, options = {}) {
  const sanitized = sanitizeProfileImageUrl(url);
  if (!sanitized) return '';

  if (isLegacyS3Url(sanitized)) {
    return '';
  }

  if (isExternalProfileUrl(sanitized)) {
    return sanitized;
  }

  if (isDatabaseProfileMediaUrl(sanitized)) {
    const absolute = sanitized.startsWith('http')
      ? sanitized
      : `${API_BASE_URL}${sanitized.startsWith('/') ? sanitized : `/${sanitized}`}`;
    return appendAuthToMediaUrl(absolute, options);
  }

  return '';
}

/** Keep only safe URL references in auth state — never expose raw image bytes. */
export function withSanitizedProfileImage(user) {
  if (!user || typeof user !== 'object') return user;
  const next = { ...user };
  if ('profileImageUrl' in next) {
    const cleaned = sanitizeProfileImageUrl(next.profileImageUrl);
    next.profileImageUrl = cleaned && !isLegacyS3Url(cleaned) ? cleaned : null;
  }
  if ('photoUrl' in next) {
    const cleaned = sanitizeProfileImageUrl(next.photoUrl);
    next.photoUrl = cleaned && !isLegacyS3Url(cleaned) ? cleaned : null;
  }
  if ('profileBannerUrl' in next && next.profileBannerUrl) {
    const cleaned = sanitizeProfileImageUrl(next.profileBannerUrl);
    next.profileBannerUrl = cleaned || next.profileBannerUrl;
  }
  if ('profileImageS3Key' in next) delete next.profileImageS3Key;
  if ('profileBannerS3Key' in next) delete next.profileBannerS3Key;
  return next;
}

export function hasStoredProfileImage(user) {
  if (!user) return false;
  const imageUrl = sanitizeProfileImageUrl(user.profileImageUrl);
  return Boolean((imageUrl && !isLegacyS3Url(imageUrl)) || sanitizeProfileImageUrl(user.photoUrl));
}
