import { createSlice } from '@reduxjs/toolkit';

const initialTags = [
  {
    name: 'javascript',
    count: 2456789,
    description: 'JavaScript is a high-level, dynamic, untyped programming language.',
    related: ['typescript', 'nodejs', 'react', 'angular', 'vue'],
  },
  {
    name: 'react',
    count: 1234567,
    description: 'React is a JavaScript library for building user interfaces.',
    related: ['javascript', 'redux', 'hooks', 'jsx', 'nextjs'],
  },
  {
    name: 'css',
    count: 987654,
    description: 'CSS is a stylesheet language used for describing the presentation of HTML.',
    related: ['html', 'sass', 'flexbox', 'grid', 'tailwind'],
  },
  {
    name: 'nodejs',
    count: 876543,
    description: 'Node.js is a JavaScript runtime built on Chrome\'s V8 engine.',
    related: ['javascript', 'express', 'npm', 'mongodb', 'rest-api'],
  },
  {
    name: 'typescript',
    count: 654321,
    description: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript.',
    related: ['javascript', 'react', 'angular', 'nodejs', 'generics'],
  },
  {
    name: 'python',
    count: 543210,
    description: 'Python is a versatile programming language known for its simplicity.',
    related: ['django', 'flask', 'machine-learning', 'pandas', 'numpy'],
  },
  {
    name: 'html',
    count: 432109,
    description: 'HTML is the standard markup language for creating web pages.',
    related: ['css', 'javascript', 'dom', 'accessibility', 'semantic'],
  },
  {
    name: 'redux',
    count: 321098,
    description: 'Redux is a predictable state container for JavaScript apps.',
    related: ['react', 'javascript', 'state-management', 'redux-toolkit', 'middleware'],
  },
  {
    name: 'hooks',
    count: 210987,
    description: 'React Hooks let you use state and other React features without writing a class.',
    related: ['react', 'usestate', 'useeffect', 'usememo', 'custom-hooks'],
  },
  {
    name: 'flexbox',
    count: 198765,
    description: 'CSS Flexbox is a layout module for creating flexible responsive layouts.',
    related: ['css', 'grid', 'layout', 'responsive-design', 'alignment'],
  },
  {
    name: 'chakra-ui',
    count: 87654,
    description: 'Chakra UI is a simple, modular component library for React applications.',
    related: ['react', 'ui-components', 'theming', 'accessibility', 'dark-mode'],
  },
  {
    name: 'rest-api',
    count: 76543,
    description: 'REST API is an architectural style for designing networked applications.',
    related: ['api', 'http', 'json', 'express', 'nodejs'],
  },
  {
    name: 'state-management',
    count: 65432,
    description: 'State management patterns and libraries for complex applications.',
    related: ['redux', 'context-api', 'mobx', 'zustand', 'recoil'],
  },
  {
    name: 'performance',
    count: 54321,
    description: 'Techniques and tools for optimizing application performance.',
    related: ['optimization', 'lazy-loading', 'caching', 'profiling', 'bundle-size'],
  },
  {
    name: 'error-handling',
    count: 43210,
    description: 'Best practices for handling errors in applications.',
    related: ['try-catch', 'error-boundary', 'logging', 'debugging', 'exceptions'],
  },
];

const initialState = {
  tags: initialTags,
  selectedTag: null,
  loading: false,
  error: null,
  filters: {
    sortBy: 'popular', // popular, name, newest
    searchQuery: '',
  },
};

const tagsSlice = createSlice({
  name: 'tags',
  initialState,
  reducers: {
    setSelectedTag: (state, action) => {
      state.selectedTag = state.tags.find((t) => t.name === action.payload);
    },
    clearSelectedTag: (state) => {
      state.selectedTag = null;
    },
    setTagFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setTagSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
  },
});

// Selectors
export const selectAllTags = (state) => state.tags.tags;
export const selectSelectedTag = (state) => state.tags.selectedTag;
export const selectTagsLoading = (state) => state.tags.loading;

export const selectFilteredTags = (state) => {
  const { tags, filters } = state.tags;
  let filtered = [...tags];

  // Apply search filter
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.name.toLowerCase().includes(query) ||
        t.description?.toLowerCase().includes(query)
    );
  }

  // Apply sorting
  switch (filters.sortBy) {
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'popular':
    default:
      filtered.sort((a, b) => b.count - a.count);
      break;
  }

  return filtered;
};

export const selectPopularTags = (state) => {
  return [...state.tags.tags]
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
};

export const {
  setSelectedTag,
  clearSelectedTag,
  setTagFilters,
  setTagSearchQuery,
} = tagsSlice.actions;

export default tagsSlice.reducer;
