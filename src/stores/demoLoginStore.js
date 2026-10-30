const STORAGE_KEY = 'dex_demo_login_status';
const CHANNEL_NAME = 'dex_demo_login';

const EMPTY = {
  enabled: false,
  password: '',
  passwordBin: '',
  vesselPassword: '',
  vesselPasswordBin: '',
};

let current = EMPTY;
const listeners = new Set();
let channel = null;

function decodePasswordBin(value) {
  const hex = String(value || '').trim();
  if (!hex || hex.length % 2 !== 0 || /[^0-9a-f]/i.test(hex)) return '';
  try {
    return hex.match(/.{2}/g).map((byte) => String.fromCharCode(parseInt(byte, 16))).join('');
  } catch {
    return '';
  }
}

export function normalizeDemoLoginStatus(payload) {
  if (!payload || payload.enabled !== true) return EMPTY;
  const passwordBin = String(payload.passwordBin || payload.vesselPasswordBin || '').trim();
  const password = decodePasswordBin(passwordBin);
  return {
    enabled: true,
    password,
    passwordBin,
    vesselPassword: password,
    vesselPasswordBin: passwordBin,
    updatedAt: payload.updatedAt || null,
    updatedByName: payload.updatedByName || '',
  };
}

/** Convert the visible binary hex back to the real password before API login. */
export function resolveLoginPassword(value, status = current) {
  const raw = String(value || '');
  if (!raw) return '';
  const bin = String(status?.passwordBin || status?.vesselPasswordBin || '').trim();
  if (bin && raw.toLowerCase() === bin.toLowerCase()) {
    return status?.password || decodePasswordBin(raw);
  }
  return raw;
}

function emitLocal(status) {
  current = status;
  listeners.forEach((fn) => {
    try { fn(status); } catch { /* ignore */ }
  });
}

function persist(payload) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      enabled: Boolean(payload?.enabled),
      passwordBin: payload?.passwordBin || '',
      vesselPasswordBin: payload?.vesselPasswordBin || '',
      updatedAt: payload?.updatedAt || null,
    }));
  } catch { /* ignore */ }
}

function getChannel() {
  if (channel || typeof BroadcastChannel === 'undefined') return channel;
  try {
    channel = new BroadcastChannel(CHANNEL_NAME);
    channel.onmessage = (event) => {
      emitLocal(normalizeDemoLoginStatus(event.data));
    };
  } catch {
    channel = null;
  }
  return channel;
}

export function getDemoLoginStatus() {
  return current;
}

export function applyDemoLoginPayload(payload, { broadcast = true } = {}) {
  const next = normalizeDemoLoginStatus(payload);
  emitLocal(next);
  persist(payload);
  if (broadcast) {
    try { getChannel()?.postMessage(payload || { enabled: false }); } catch { /* ignore */ }
  }
  return next;
}

export function subscribeDemoLoginStore(fn) {
  listeners.add(fn);
  fn(current);
  return () => listeners.delete(fn);
}

if (typeof window !== 'undefined') {
  getChannel();
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    try {
      applyDemoLoginPayload(JSON.parse(event.newValue || '{}'), { broadcast: false });
    } catch {
      applyDemoLoginPayload({ enabled: false }, { broadcast: false });
    }
  });
}
