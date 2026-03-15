import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../utils/api';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const { user, userType } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [pollingInterval, setPollingInterval] = useState(null);

  // Fetch notifications
  const fetchNotifications = useCallback(async (unreadOnly = false) => {
    if (!user || !userType) {
      console.log('[NOTIFICATION FETCH] Skipping - no user or userType:', { user: !!user, userType });
      return;
    }

    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: 1,
        limit: 50,
        unreadOnly: unreadOnly.toString()
      });
      
      console.log('[NOTIFICATION FETCH] Fetching notifications for:', { userType, userId: user._id, unreadOnly });
      const response = await api.get(`/notifications?${params}`);
      console.log('[NOTIFICATION FETCH] Response:', {
        notificationsCount: response.data.notifications?.length || 0,
        unreadCount: response.data.unreadCount || 0,
        total: response.data.total || 0
      });
      console.log('[NOTIFICATION FETCH] Notifications:', response.data.notifications?.map(n => ({
        id: n._id,
        type: n.type,
        title: n.title,
        isRead: n.isRead
      })));
      
      const fetchedNotifications = response.data.notifications || [];
      const fetchedUnread = response.data.unreadCount || 0;
      const fetchedTotal = response.data.total || fetchedNotifications.length || 0;

      setNotifications(fetchedNotifications);
      setUnreadCount(fetchedUnread);
      setTotalCount(fetchedTotal);
    } catch (error) {
      console.error('[NOTIFICATION FETCH] Error fetching notifications:', error);
      console.error('[NOTIFICATION FETCH] Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
    } finally {
      setLoading(false);
    }
  }, [user, userType]);

  // Fetch unread count only (lightweight)
  const fetchUnreadCount = useCallback(async () => {
    if (!user || !userType) return;

    try {
      const response = await api.get('/notifications/unread-count');
      setUnreadCount(response.data.unreadCount || 0);
      if (typeof response.data.total === 'number') {
        setTotalCount(response.data.total);
      }
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  }, [user, userType]);

  // Mark notification as read
  const markAsRead = useCallback(async (notificationId) => {
    try {
      await api.patch(`/notifications/${notificationId}/read`);
      setNotifications(prev => 
        prev.map(notif => 
          notif._id === notificationId 
            ? { ...notif, isRead: true, readAt: new Date() }
            : notif
        )
      );
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  }, []);

  // Mark all notifications as read (Clear All button) – then refetch so counts are real
  const markAllAsRead = useCallback(async () => {
    try {
      await api.patch('/notifications/mark-all-read');
      setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true, readAt: notif.readAt || new Date() })));
      setUnreadCount(0);
      await fetchNotifications(false);
    } catch (error) {
      console.error('Error marking all as read:', error);
      throw error;
    }
  }, [fetchNotifications]);

  // Delete notification
  const deleteNotification = useCallback(async (notificationId) => {
    try {
      await api.delete(`/notifications/${notificationId}`);
      const notification = notifications.find(n => n._id === notificationId);
      setNotifications(prev => prev.filter(notif => notif._id !== notificationId));
      if (notification && !notification.isRead) {
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
      setTotalCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  }, [notifications]);

  // Delete all read notifications – refetch so counts stay real
  const deleteAllRead = useCallback(async () => {
    try {
      await api.delete('/notifications/read/all');
      await fetchNotifications(false);
    } catch (error) {
      console.error('Error deleting all read notifications:', error);
      throw error;
    }
  }, [fetchNotifications]);

  // Delete all notifications (read + unread)
  const deleteAll = useCallback(async () => {
    try {
      await api.delete('/notifications/all');
      setNotifications([]);
      setUnreadCount(0);
      setTotalCount(0);
    } catch (error) {
      console.error('Error deleting all notifications:', error);
    }
  }, []);

  // Start polling for unread count (every 30 seconds)
  useEffect(() => {
    if (!user || !userType) return;

    // Initial fetch
    fetchUnreadCount();

    // Set up polling interval
    const interval = setInterval(() => {
      fetchUnreadCount();
    }, 30000); // Poll every 30 seconds

    setPollingInterval(interval);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [user, userType, fetchUnreadCount]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [pollingInterval]);

  const value = {
    notifications,
    unreadCount,
    totalCount,
    loading,
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllRead,
    deleteAll
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

