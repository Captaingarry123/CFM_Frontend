import { create } from 'zustand';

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

export const useUiStore = create((set, get) => ({
  activeScreen: 'dash',
  toast: null,
  formId: null,
  formRecordId: null,
  formInitialValues: undefined,
  trailId: null,
  theme: readTheme(),
  sidebarCollapsed: readSidebarCollapsed(),
  setScreen: (activeScreen) => set({ activeScreen }),
  setToast: (toast) => set({ toast }),
  openForm: (formId, formRecordId = null, formInitialValues = undefined) => set({ formId, formRecordId, formInitialValues }),
  closeForm: () => set({ formId: null, formRecordId: null, formInitialValues: undefined }),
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
}));
