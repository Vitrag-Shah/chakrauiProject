import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sidebarOpen: true,
  mobileMenuOpen: false,
  activeModal: null, // 'login', 'signup', 'askQuestion', etc.
  toasts: [],
  isSearchFocused: false,
  theme: 'light',
  loadingStates: {
    global: false,
    questions: false,
    users: false,
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action) => {
      state.sidebarOpen = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    openModal: (state, action) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
    addToast: (state, action) => {
      state.toasts.push({
        id: Date.now(),
        ...action.payload,
      });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    clearToasts: (state) => {
      state.toasts = [];
    },
    setSearchFocused: (state, action) => {
      state.isSearchFocused = action.payload;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
    setLoadingState: (state, action) => {
      const { key, value } = action.payload;
      state.loadingStates[key] = value;
    },
  },
});

// Selectors
export const selectSidebarOpen = (state) => state.ui.sidebarOpen;
export const selectMobileMenuOpen = (state) => state.ui.mobileMenuOpen;
export const selectActiveModal = (state) => state.ui.activeModal;
export const selectToasts = (state) => state.ui.toasts;
export const selectIsSearchFocused = (state) => state.ui.isSearchFocused;
export const selectTheme = (state) => state.ui.theme;
export const selectLoadingStates = (state) => state.ui.loadingStates;

export const {
  toggleSidebar,
  setSidebarOpen,
  toggleMobileMenu,
  setMobileMenuOpen,
  openModal,
  closeModal,
  addToast,
  removeToast,
  clearToasts,
  setSearchFocused,
  setTheme,
  toggleTheme,
  setLoadingState,
} = uiSlice.actions;

export default uiSlice.reducer;
