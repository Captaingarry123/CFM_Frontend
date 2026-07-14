/**
 * Brand / legacy Crewdex logos must never appear as a user profile photo.
 * Returns the URL if it looks like a real avatar, otherwise ''.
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

export function withSanitizedProfileImage(user) {
  if (!user || typeof user !== 'object') return user;
  const next = { ...user };
  if ('profileImageUrl' in next) {
    next.profileImageUrl = sanitizeProfileImageUrl(next.profileImageUrl) || null;
  }
  if ('photoUrl' in next) {
    next.photoUrl = sanitizeProfileImageUrl(next.photoUrl) || null;
  }
  return next;
}
