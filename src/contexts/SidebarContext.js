import { create } from 'zustand';

function readOpen(type) {
  try {
    const saved = localStorage.getItem(`${type}SidebarOpen`);
    if (!saved || saved === 'undefined' || saved === 'null') return false;
    return Boolean(JSON.parse(saved));
  } catch (error) {
    localStorage.removeItem(`${type}SidebarOpen`);
    return false;
  }
}

function persist(type, open) {
  try {
    const val = typeof open === 'boolean' ? open : Boolean(open);
    localStorage.setItem(`${type}SidebarOpen`, JSON.stringify(val));
  } catch (error) {
    console.warn('Failed to save sidebar state to localStorage:', error);
  }
}

export const useSidebarStore = create((set, get) => ({
  type: 'admin',
  openByType: {
    admin: readOpen('admin'),
    client: readOpen('client'),
    vessel: readOpen('vessel'),
  },
  setType: (type) => set({ type }),
  setSidebarOpen: (open) => {
    const type = get().type;
    persist(type, open);
    set((s) => ({ openByType: { ...s.openByType, [type]: typeof open === 'function' ? open(s.openByType[type]) : open } }));
  },
  toggleSidebar: () => {
    const type = get().type;
    const next = !get().openByType[type];
    persist(type, next);
    set((s) => ({ openByType: { ...s.openByType, [type]: next } }));
  },
  openSidebar: () => {
    const type = get().type;
    persist(type, true);
    set((s) => ({ openByType: { ...s.openByType, [type]: true } }));
  },
  closeSidebar: () => {
    const type = get().type;
    persist(type, false);
    set((s) => ({ openByType: { ...s.openByType, [type]: false } }));
  },
}));

export const useSidebar = () => {
  const type = useSidebarStore((s) => s.type);
  const sidebarOpen = useSidebarStore((s) => s.openByType[type]);
  const setSidebarOpen = useSidebarStore((s) => s.setSidebarOpen);
  const toggleSidebar = useSidebarStore((s) => s.toggleSidebar);
  const openSidebar = useSidebarStore((s) => s.openSidebar);
  const closeSidebar = useSidebarStore((s) => s.closeSidebar);
  return { sidebarOpen, setSidebarOpen, toggleSidebar, openSidebar, closeSidebar };
};

export const SidebarProvider = ({ children, type = 'admin' }) => {
  if (useSidebarStore.getState().type !== type) {
    useSidebarStore.setState({ type });
  }
  return children;
};
