import React, { useEffect, useMemo, useState } from 'react';
import { resolveProfileMediaUrl } from '../../utils/profileImage';

const ProfileAvatarImage = ({
  profileImageUrl,
  alt = 'Profile',
  className = '',
  fallback = null,
  cacheBust,
}) => {
  const [loadFailed, setLoadFailed] = useState(false);

  const resolvedSrc = useMemo(
    () => resolveProfileMediaUrl(profileImageUrl, { cacheBust }),
    [profileImageUrl, cacheBust]
  );

  useEffect(() => {
    setLoadFailed(false);
  }, [resolvedSrc]);

  if (!resolvedSrc || loadFailed) {
    return fallback;
  }

  return (
    <img
      key={resolvedSrc}
      src={resolvedSrc}
      alt={alt}
      className={className}
      onError={() => setLoadFailed(true)}
    />
  );
};

export default ProfileAvatarImage;
