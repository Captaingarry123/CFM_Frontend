const placeCache = new Map();
const CACHE_PRECISION = 3;

function cacheKey(lat, lng) {
  return `${Number(lat).toFixed(CACHE_PRECISION)},${Number(lng).toFixed(CACHE_PRECISION)}`;
}

function formatCityLabel(address = {}, displayName = '') {
  const city =
    address.city ||
    address.town ||
    address.village ||
    address.municipality ||
    address.suburb ||
    address.county ||
    address.state_district ||
    address.state ||
    displayName.split(',')[0]?.trim() ||
    '';

  const country = address.country || '';
  if (!city) return country;
  if (country && !city.toLowerCase().includes(country.toLowerCase())) {
    return `${city}, ${country}`;
  }
  return city;
}

/** Reverse geocode GPS coordinates to a human-readable city / place label. */
export async function resolveCityName(latitude, longitude) {
  const lat = Number(latitude);
  const lng = Number(longitude);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return '';

  const key = cacheKey(lat, lng);
  if (placeCache.has(key)) return placeCache.get(key);

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'DexCentral-Vessel-Portal/1.0',
          Accept: 'application/json'
        }
      }
    );

    if (!response.ok) return '';

    const data = await response.json();
    const label = formatCityLabel(data?.address || {}, data?.display_name || '');
    placeCache.set(key, label);
    return label;
  } catch {
    return '';
  }
}
