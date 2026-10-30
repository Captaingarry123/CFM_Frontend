import { useEffect } from 'react';
import { create } from 'zustand';
import { api } from '../utils/api';

export const useUrgentCrewStore = create((set) => ({
  urgentCrew: [],
  loading: false,
  fetchUrgentCrew: async () => {
    try {
      set({ loading: true });
      const response = await api.get('/admin/dashboard');
      set({ urgentCrew: response.data?.urgentCrew || [], loading: false });
    } catch (error) {
      console.error('Error fetching urgent crew:', error);
      set({ urgentCrew: [], loading: false });
    }
  },
}));

export const useUrgentCrew = () => useUrgentCrewStore();

export const UrgentCrewProvider = ({ children }) => {
  const fetchUrgentCrew = useUrgentCrewStore((s) => s.fetchUrgentCrew);
  useEffect(() => {
    fetchUrgentCrew();
  }, [fetchUrgentCrew]);
  return children;
};
