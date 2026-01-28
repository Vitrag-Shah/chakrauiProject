import { createSlice } from '@reduxjs/toolkit';

const initialNotifications = [
  {
    id: 1,
    type: 'answer',
    message: 'webdev_pro answered your question about CSS Flexbox',
    questionId: 1,
    read: false,
    createdAt: '2024-01-17T10:30:00Z',
  },
  {
    id: 2,
    type: 'vote',
    message: 'Your answer received 10 upvotes',
    questionId: 2,
    read: false,
    createdAt: '2024-01-17T09:00:00Z',
  },
  {
    id: 3,
    type: 'accept',
    message: 'Your answer was accepted!',
    questionId: 5,
    read: true,
    createdAt: '2024-01-16T15:00:00Z',
  },
  {
    id: 4,
    type: 'comment',
    message: 'cssmaster commented on your answer',
    questionId: 1,
    read: true,
    createdAt: '2024-01-16T11:00:00Z',
  },
  {
    id: 5,
    type: 'badge',
    message: 'You earned the "Helpful" badge!',
    read: true,
    createdAt: '2024-01-15T14:00:00Z',
  },
];

const initialState = {
  notifications: initialNotifications,
  unreadCount: initialNotifications.filter((n) => !n.read).length,
  loading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      const notification = {
        id: Date.now(),
        read: false,
        createdAt: new Date().toISOString(),
        ...action.payload,
      };
      state.notifications.unshift(notification);
      state.unreadCount += 1;
    },
    markAsRead: (state, action) => {
      const notification = state.notifications.find((n) => n.id === action.payload);
      if (notification && !notification.read) {
        notification.read = true;
        state.unreadCount -= 1;
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
      state.unreadCount = 0;
    },
    deleteNotification: (state, action) => {
      const notification = state.notifications.find((n) => n.id === action.payload);
      if (notification && !notification.read) {
        state.unreadCount -= 1;
      }
      state.notifications = state.notifications.filter((n) => n.id !== action.payload);
    },
    clearAllNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
    },
  },
});

// Selectors
export const selectAllNotifications = (state) => state.notifications.notifications;
export const selectUnreadCount = (state) => state.notifications.unreadCount;
export const selectUnreadNotifications = (state) =>
  state.notifications.notifications.filter((n) => !n.read);

export const {
  addNotification,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  clearAllNotifications,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;
