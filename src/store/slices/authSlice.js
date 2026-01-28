import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: true, // Start as logged in for demo
  user: {
    id: 100,
    username: 'demo_user',
    email: 'demo@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=demo',
    reputation: 1250,
    badges: {
      gold: 2,
      silver: 8,
      bronze: 24,
    },
    questionsCount: 12,
    answersCount: 45,
    bio: 'Welcome to DevForums! This is a demo account.',
    location: 'Internet',
    website: '',
    joinedAt: '2024-01-01T00:00:00Z',
    lastSeen: new Date().toISOString(),
    tags: ['javascript', 'react', 'css'],
    savedQuestions: [1, 3, 5],
    votedQuestions: { 1: 'up', 2: 'up' },
    votedAnswers: { 1: 'up', 3: 'up' },
  },
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    saveQuestion: (state, action) => {
      if (state.user) {
        if (!state.user.savedQuestions.includes(action.payload)) {
          state.user.savedQuestions.push(action.payload);
        }
      }
    },
    unsaveQuestion: (state, action) => {
      if (state.user) {
        state.user.savedQuestions = state.user.savedQuestions.filter(
          (id) => id !== action.payload
        );
      }
    },
    recordQuestionVote: (state, action) => {
      const { questionId, voteType } = action.payload;
      if (state.user) {
        if (state.user.votedQuestions[questionId] === voteType) {
          delete state.user.votedQuestions[questionId];
        } else {
          state.user.votedQuestions[questionId] = voteType;
        }
      }
    },
    recordAnswerVote: (state, action) => {
      const { answerId, voteType } = action.payload;
      if (state.user) {
        if (state.user.votedAnswers[answerId] === voteType) {
          delete state.user.votedAnswers[answerId];
        } else {
          state.user.votedAnswers[answerId] = voteType;
        }
      }
    },
    incrementUserReputation: (state, action) => {
      if (state.user) {
        state.user.reputation += action.payload;
      }
    },
    setAuthLoading: (state, action) => {
      state.loading = action.payload;
    },
    setAuthError: (state, action) => {
      state.error = action.payload;
    },
  },
});

// Selectors
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectCurrentUser = (state) => state.auth.user;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;
export const selectSavedQuestions = (state) => state.auth.user?.savedQuestions || [];
export const selectVotedQuestions = (state) => state.auth.user?.votedQuestions || {};
export const selectVotedAnswers = (state) => state.auth.user?.votedAnswers || {};

export const {
  login,
  logout,
  updateProfile,
  saveQuestion,
  unsaveQuestion,
  recordQuestionVote,
  recordAnswerVote,
  incrementUserReputation,
  setAuthLoading,
  setAuthError,
} = authSlice.actions;

export default authSlice.reducer;
