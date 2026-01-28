import { configureStore } from '@reduxjs/toolkit';
import questionsReducer from './slices/questionsSlice';
import usersReducer from './slices/usersSlice';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import tagsReducer from './slices/tagsSlice';
import notificationsReducer from './slices/notificationsSlice';

export const store = configureStore({
  reducer: {
    questions: questionsReducer,
    users: usersReducer,
    auth: authReducer,
    ui: uiReducer,
    tags: tagsReducer,
    notifications: notificationsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;
