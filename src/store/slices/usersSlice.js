import { createSlice } from '@reduxjs/toolkit';

const initialUsers = [
  {
    id: 1,
    username: 'cssmaster',
    email: 'cssmaster@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cssmaster',
    reputation: 15420,
    badges: {
      gold: 12,
      silver: 45,
      bronze: 89,
    },
    questionsCount: 34,
    answersCount: 156,
    bio: 'CSS enthusiast and web developer with 8 years of experience.',
    location: 'San Francisco, CA',
    website: 'https://cssmaster.dev',
    joinedAt: '2020-03-15T00:00:00Z',
    lastSeen: '2024-01-17T10:30:00Z',
    tags: ['css', 'html', 'flexbox', 'grid', 'sass'],
  },
  {
    id: 2,
    username: 'webdev_pro',
    email: 'webdev@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=webdev',
    reputation: 28340,
    badges: {
      gold: 25,
      silver: 78,
      bronze: 134,
    },
    questionsCount: 12,
    answersCount: 342,
    bio: 'Full-stack developer passionate about clean code and best practices.',
    location: 'New York, NY',
    website: 'https://webdevpro.io',
    joinedAt: '2019-06-20T00:00:00Z',
    lastSeen: '2024-01-17T14:00:00Z',
    tags: ['javascript', 'react', 'nodejs', 'typescript', 'mongodb'],
  },
  {
    id: 3,
    username: 'grid_guru',
    email: 'grid@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=grid',
    reputation: 12500,
    badges: {
      gold: 8,
      silver: 32,
      bronze: 67,
    },
    questionsCount: 18,
    answersCount: 98,
    bio: 'CSS Grid and Layout specialist.',
    location: 'London, UK',
    website: '',
    joinedAt: '2021-01-10T00:00:00Z',
    lastSeen: '2024-01-16T18:00:00Z',
    tags: ['css', 'grid', 'layout', 'responsive-design'],
  },
  {
    id: 4,
    username: 'react_learner',
    email: 'learner@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=react',
    reputation: 890,
    badges: {
      gold: 0,
      silver: 3,
      bronze: 12,
    },
    questionsCount: 45,
    answersCount: 8,
    bio: 'Learning React and loving it!',
    location: 'Austin, TX',
    website: '',
    joinedAt: '2023-08-15T00:00:00Z',
    lastSeen: '2024-01-17T09:00:00Z',
    tags: ['react', 'javascript', 'hooks'],
  },
  {
    id: 5,
    username: 'hooks_expert',
    email: 'hooks@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hooks',
    reputation: 34200,
    badges: {
      gold: 32,
      silver: 95,
      bronze: 178,
    },
    questionsCount: 8,
    answersCount: 478,
    bio: 'React core team contributor. Hooks enthusiast.',
    location: 'Seattle, WA',
    website: 'https://hooksexpert.dev',
    joinedAt: '2018-12-01T00:00:00Z',
    lastSeen: '2024-01-17T16:00:00Z',
    tags: ['react', 'hooks', 'state-management', 'performance'],
  },
  {
    id: 10,
    username: 'api_architect',
    email: 'architect@example.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=architect',
    reputation: 42100,
    badges: {
      gold: 45,
      silver: 120,
      bronze: 234,
    },
    questionsCount: 15,
    answersCount: 567,
    bio: 'Backend architect specializing in scalable API design.',
    location: 'Berlin, Germany',
    website: 'https://apiarchitect.io',
    joinedAt: '2017-05-20T00:00:00Z',
    lastSeen: '2024-01-17T12:00:00Z',
    tags: ['nodejs', 'express', 'rest-api', 'graphql', 'microservices'],
  },
];

const initialState = {
  users: initialUsers,
  selectedUser: null,
  loading: false,
  error: null,
  filters: {
    sortBy: 'reputation', // reputation, newest, name
    searchQuery: '',
  },
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSelectedUser: (state, action) => {
      state.selectedUser = state.users.find((u) => u.id === action.payload);
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
    updateUserReputation: (state, action) => {
      const { userId, amount } = action.payload;
      const user = state.users.find((u) => u.id === userId);
      if (user) {
        user.reputation += amount;
      }
    },
    setUserFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setUserSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
  },
});

// Selectors
export const selectAllUsers = (state) => state.users.users;
export const selectSelectedUser = (state) => state.users.selectedUser;
export const selectUsersLoading = (state) => state.users.loading;

export const selectFilteredUsers = (state) => {
  const { users, filters } = state.users;
  let filtered = [...users];

  // Apply search filter
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (u) =>
        u.username.toLowerCase().includes(query) ||
        u.bio?.toLowerCase().includes(query) ||
        u.tags?.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  // Apply sorting
  switch (filters.sortBy) {
    case 'newest':
      filtered.sort((a, b) => new Date(b.joinedAt) - new Date(a.joinedAt));
      break;
    case 'name':
      filtered.sort((a, b) => a.username.localeCompare(b.username));
      break;
    case 'reputation':
    default:
      filtered.sort((a, b) => b.reputation - a.reputation);
      break;
  }

  return filtered;
};

export const selectTopUsers = (state) => {
  return [...state.users.users]
    .sort((a, b) => b.reputation - a.reputation)
    .slice(0, 5);
};

export const {
  setSelectedUser,
  clearSelectedUser,
  updateUserReputation,
  setUserFilters,
  setUserSearchQuery,
} = usersSlice.actions;

export default usersSlice.reducer;
