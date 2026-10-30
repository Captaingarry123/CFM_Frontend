import { useSyncExternalStore } from 'react';

const THEME_KEY = 'dexcentral_l1_theme';
const SB_KEY = 'dexcentral_l1_sb_collapsed';

function readTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === 'light' || t === 'dark') return t;
  } catch {
    /* ignore */
  }
  return 'dark';
}

function readSidebarCollapsed() {
  try {
    return localStorage.getItem(SB_KEY) === '1';
  } catch {
    return false;
  }
}

let state;
const listeners = new Set();
const get = () => state;
const set = (partial) => {
  const next = typeof partial === 'function' ? partial(state) : partial;
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
};

state = {
  activeScreen: 'dash',
  toast: null,
  formId: null,
  formRecordId: null,
  trailId: null,
  theme: readTheme(),
  sidebarCollapsed: readSidebarCollapsed(),
  setScreen: (activeScreen) => set({ activeScreen }),
  setToast: (toast) => set({ toast }),
  openForm: (formId, formRecordId = null) => set({ formId, formRecordId }),
  closeForm: () => set({ formId: null, formRecordId: null }),
  openTrail: (trailId) => set({ trailId }),
  closeTrail: () => set({ trailId: null }),
  setTheme: (theme) => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
    set({ theme });
  },
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ignore */
    }
    set({ theme: next });
  },
  setSidebarCollapsed: (sidebarCollapsed) => {
    try {
      localStorage.setItem(SB_KEY, sidebarCollapsed ? '1' : '0');
    } catch {
      /* ignore */
    }
    set({ sidebarCollapsed });
  },
  toggleSidebar: () => {
    const next = !get().sidebarCollapsed;
    try {
      localStorage.setItem(SB_KEY, next ? '1' : '0');
    } catch {
      /* ignore */
    }
    set({ sidebarCollapsed: next });
  },
};

export function useUiStore(selector) {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => (selector ? selector(state) : state),
    () => (selector ? selector(state) : state),
  );
}
