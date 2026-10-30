import { useEffect } from 'react';
import { create } from 'zustand';
import { api } from '../utils/api';
import { useAuthStore } from './AuthContext';
import { subscribeToNotificationUpdates } from '../services/socket';

export const useNotificationStore = create((set, get) => ({
  notifications: [],
  unreadCount: 0,
  totalCount: 0,
  loading: false,

  fetchNotifications: async (unreadOnly = false) => {
    const { user, userType } = useAuthStore.getState();
    if (!user || !userType) {
      console.log('[NOTIFICATION FETCH] Skipping - no user or userType:', { user: !!user, userType });
      return;
    }

    try {
      set({ loading: true });
      const params = new URLSearchParams({
        page: 1,
        limit: 50,
        unreadOnly: unreadOnly.toString(),
      });

      console.log('[NOTIFICATION FETCH] Fetching notifications for:', { userType, userId: user._id, unreadOnly });
      const response = await api.get(`/notifications?${params}`);
      console.log('[NOTIFICATION FETCH] Response:', {
        notificationsCount: response.data.notifications?.length || 0,
        unreadCount: response.data.unreadCount || 0,
        total: response.data.total || 0,
      });

      const fetchedNotifications = response.data.notifications || [];
      const fetchedUnread = response.data.unreadCount || 0;
      const fetchedTotal = response.data.total || fetchedNotifications.length || 0;

      set({
        notifications: fetchedNotifications,
        unreadCount: fetchedUnread,
        totalCount: fetchedTotal,
        loading: false,
      });
    } catch (error) {
      console.error('[NOTIFICATION FETCH] Error fetching notifications:', error);
      set({ loading: false });
    }
  },

  fetchUnreadCount: async () => {
    const { user, userType } = useAuthStore.getState();
    if (!user || !userType) return;

    try {
      const response = await api.get('/notifications/unread-count');
      const patch = { unreadCount: response.data.unreadCount || 0 };
      if (typeof response.data.total === 'number') {
        patch.totalCount = response.data.total;
      }
      set(patch);
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  },

  markAsRead: async (notificationId) => {
    try {
      await api.patch(`/notifications/${notificationId}/read`);
      set((state) => ({
        notifications: state.notifications.map((notif) =>
          notif._id === notificationId
            ? { ...notif, isRead: true, readAt: new Date() }
            : notif
        ),
        unreadCount: Math.max(0, state.unreadCount - 1),
      }));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  },

  markAllAsRead: async () => {
    try {
      await api.patch('/notifications/mark-all-read');
      set((state) => ({
        notifications: state.notifications.map((notif) => ({
          ...notif,
          isRead: true,
          readAt: notif.readAt || new Date(),
        })),
        unreadCount: 0,
      }));
      await get().fetchNotifications(false);
    } catch (error) {
      console.error('Error marking all as read:', error);
      throw error;
    }
  },

  deleteNotification: async (notificationId) => {
    try {
      await api.delete(`/notifications/${notificationId}`);
      set((state) => {
        const notification = state.notifications.find((n) => n._id === notificationId);
        return {
          notifications: state.notifications.filter((notif) => notif._id !== notificationId),
          unreadCount: notification && !notification.isRead
            ? Math.max(0, state.unreadCount - 1)
            : state.unreadCount,
          totalCount: Math.max(0, state.totalCount - 1),
        };
      });
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  },

  deleteAllRead: async () => {
    try {
      await api.delete('/notifications/read/all');
      await get().fetchNotifications(false);
    } catch (error) {
      console.error('Error deleting all read notifications:', error);
      throw error;
    }
  },

  deleteAll: async () => {
    try {
      await api.delete('/notifications/all');
      set({ notifications: [], unreadCount: 0, totalCount: 0 });
    } catch (error) {
      console.error('Error deleting all notifications:', error);
    }
  },
}));

export const useNotifications = () => useNotificationStore();

export const NotificationProvider = ({ children }) => {
  const user = useAuthStore((s) => s.user);
  const userType = useAuthStore((s) => s.userType);
  const fetchUnreadCount = useNotificationStore((s) => s.fetchUnreadCount);

  useEffect(() => {
    if (!user || !userType) return undefined;
    fetchUnreadCount();
    return subscribeToNotificationUpdates(() => {
      fetchUnreadCount();
    });
  }, [user, userType, fetchUnreadCount]);

  return children;
};
