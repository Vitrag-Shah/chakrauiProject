import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Initial mock data for questions
const initialQuestions = [
  {
    id: 1,
    title: 'How to center a div in CSS using Flexbox?',
    body: 'I have been trying to center a div both horizontally and vertically using CSS Flexbox. I have tried using justify-content and align-items but it does not seem to work. Can someone help me understand the proper way to do this?\n\n```css\n.container {\n  display: flex;\n}\n```\n\nWhat am I missing here?',
    author: {
      id: 1,
      username: 'cssmaster',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cssmaster',
      reputation: 15420,
    },
    tags: ['css', 'flexbox', 'html', 'layout'],
    votes: 127,
    answers: [
      {
        id: 1,
        body: 'To center a div using Flexbox, you need to set the container to `display: flex` and then use `justify-content: center` for horizontal centering and `align-items: center` for vertical centering.\n\n```css\n.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh; /* Important: container needs a height */\n}\n```\n\nThe key is that your container needs to have a defined height for vertical centering to work.',
        author: {
          id: 2,
          username: 'webdev_pro',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=webdev',
          reputation: 28340,
        },
        votes: 89,
        isAccepted: true,
        createdAt: '2024-01-15T10:30:00Z',
        comments: [
          {
            id: 1,
            text: 'This worked perfectly! Thanks!',
            author: 'cssmaster',
            createdAt: '2024-01-15T11:00:00Z',
          },
        ],
      },
      {
        id: 2,
        body: 'Another approach is to use CSS Grid which can be even simpler:\n\n```css\n.container {\n  display: grid;\n  place-items: center;\n  height: 100vh;\n}\n```\n\n`place-items: center` is a shorthand for both `align-items` and `justify-items`.',
        author: {
          id: 3,
          username: 'grid_guru',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=grid',
          reputation: 12500,
        },
        votes: 45,
        isAccepted: false,
        createdAt: '2024-01-15T12:00:00Z',
        comments: [],
      },
    ],
    views: 2340,
    createdAt: '2024-01-15T09:00:00Z',
    updatedAt: '2024-01-15T09:00:00Z',
    hasAcceptedAnswer: true,
  },
  {
    id: 2,
    title: 'Understanding React useEffect cleanup function',
    body: 'I am confused about when and why to use the cleanup function in useEffect. Can someone explain with practical examples?\n\n```javascript\nuseEffect(() => {\n  // effect code\n  return () => {\n    // cleanup - when does this run?\n  };\n}, [dependency]);\n```',
    author: {
      id: 4,
      username: 'react_learner',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=react',
      reputation: 890,
    },
    tags: ['react', 'hooks', 'useeffect', 'javascript'],
    votes: 89,
    answers: [
      {
        id: 3,
        body: 'The cleanup function runs in two scenarios:\n\n1. **Before the effect runs again** (when dependencies change)\n2. **When the component unmounts**\n\nCommon use cases include:\n- Clearing timers/intervals\n- Unsubscribing from subscriptions\n- Canceling API requests\n\n```javascript\nuseEffect(() => {\n  const timer = setInterval(() => {\n    console.log("tick");\n  }, 1000);\n\n  return () => clearInterval(timer); // Cleanup!\n}, []);\n```',
        author: {
          id: 5,
          username: 'hooks_expert',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hooks',
          reputation: 34200,
        },
        votes: 67,
        isAccepted: true,
        createdAt: '2024-01-14T15:30:00Z',
        comments: [],
      },
    ],
    views: 1560,
    createdAt: '2024-01-14T14:00:00Z',
    updatedAt: '2024-01-14T14:00:00Z',
    hasAcceptedAnswer: true,
  },
  {
    id: 3,
    title: 'Redux Toolkit vs Context API for state management',
    body: 'I am starting a new React project and trying to decide between Redux Toolkit and Context API for state management. What are the pros and cons of each approach?\n\nMy app will have:\n- User authentication\n- Shopping cart\n- Product listings with filters\n- User preferences',
    author: {
      id: 6,
      username: 'newdev2024',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=newdev',
      reputation: 245,
    },
    tags: ['react', 'redux', 'context-api', 'state-management'],
    votes: 156,
    answers: [],
    views: 3420,
    createdAt: '2024-01-16T08:00:00Z',
    updatedAt: '2024-01-16T08:00:00Z',
    hasAcceptedAnswer: false,
  },
  {
    id: 4,
    title: 'How to implement dark mode with Chakra UI?',
    body: 'I want to add dark mode toggle to my React app using Chakra UI. What is the best approach to implement this and persist the user preference?',
    author: {
      id: 7,
      username: 'ui_designer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=designer',
      reputation: 5670,
    },
    tags: ['chakra-ui', 'react', 'dark-mode', 'theming'],
    votes: 78,
    answers: [
      {
        id: 4,
        body: 'Chakra UI makes dark mode implementation very easy! Use the `useColorMode` hook:\n\n```javascript\nimport { useColorMode, Button } from "@chakra-ui/react";\n\nfunction ThemeToggle() {\n  const { colorMode, toggleColorMode } = useColorMode();\n  \n  return (\n    <Button onClick={toggleColorMode}>\n      {colorMode === "light" ? "🌙" : "☀️"}\n    </Button>\n  );\n}\n```\n\nChakra automatically persists the preference in localStorage!',
        author: {
          id: 8,
          username: 'chakra_dev',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chakra',
          reputation: 18900,
        },
        votes: 52,
        isAccepted: false,
        createdAt: '2024-01-13T16:00:00Z',
        comments: [],
      },
    ],
    views: 980,
    createdAt: '2024-01-13T14:00:00Z',
    updatedAt: '2024-01-13T14:00:00Z',
    hasAcceptedAnswer: false,
  },
  {
    id: 5,
    title: 'Best practices for REST API error handling in Node.js',
    body: 'What are the best practices for handling errors in a REST API built with Node.js and Express? I want to implement consistent error responses across my entire API.',
    author: {
      id: 9,
      username: 'backend_dev',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=backend',
      reputation: 7830,
    },
    tags: ['nodejs', 'express', 'rest-api', 'error-handling'],
    votes: 234,
    answers: [
      {
        id: 5,
        body: 'Here are key best practices:\n\n1. **Use HTTP status codes correctly**\n2. **Create a custom error class**\n3. **Implement global error middleware**\n4. **Log errors properly**\n\n```javascript\nclass AppError extends Error {\n  constructor(message, statusCode) {\n    super(message);\n    this.statusCode = statusCode;\n    this.isOperational = true;\n  }\n}\n\n// Global error handler\napp.use((err, req, res, next) => {\n  const statusCode = err.statusCode || 500;\n  res.status(statusCode).json({\n    success: false,\n    message: err.message,\n    ...(process.env.NODE_ENV === "development" && { stack: err.stack })\n  });\n});\n```',
        author: {
          id: 10,
          username: 'api_architect',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=architect',
          reputation: 42100,
        },
        votes: 178,
        isAccepted: true,
        createdAt: '2024-01-12T10:00:00Z',
        comments: [
          {
            id: 2,
            text: 'Great explanation! Would you also recommend using a logging library like Winston?',
            author: 'backend_dev',
            createdAt: '2024-01-12T11:00:00Z',
          },
          {
            id: 3,
            text: 'Absolutely! Winston or Pino are excellent choices for production logging.',
            author: 'api_architect',
            createdAt: '2024-01-12T11:30:00Z',
          },
        ],
      },
    ],
    views: 5670,
    createdAt: '2024-01-12T08:00:00Z',
    updatedAt: '2024-01-12T08:00:00Z',
    hasAcceptedAnswer: true,
  },
  {
    id: 6,
    title: 'TypeScript generics explained with practical examples',
    body: 'I have been using TypeScript for a while but still struggle with generics. Can someone explain when and how to use them effectively?',
    author: {
      id: 11,
      username: 'ts_newbie',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=typescript',
      reputation: 1230,
    },
    tags: ['typescript', 'generics', 'javascript'],
    votes: 312,
    answers: [],
    views: 8920,
    createdAt: '2024-01-17T11:00:00Z',
    updatedAt: '2024-01-17T11:00:00Z',
    hasAcceptedAnswer: false,
  },
  {
    id: 7,
    title: 'Optimizing React app performance with useMemo and useCallback',
    body: 'When should I use useMemo and useCallback? I have heard that overusing them can actually hurt performance. What are the guidelines?',
    author: {
      id: 12,
      username: 'perf_optimizer',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=perf',
      reputation: 3450,
    },
    tags: ['react', 'performance', 'hooks', 'optimization'],
    votes: 198,
    answers: [
      {
        id: 6,
        body: 'Great question! Here is when to use each:\n\n**useMemo** - For expensive calculations:\n```javascript\nconst sortedList = useMemo(() => {\n  return items.sort((a, b) => a.name.localeCompare(b.name));\n}, [items]);\n```\n\n**useCallback** - For functions passed to child components:\n```javascript\nconst handleClick = useCallback(() => {\n  doSomething(id);\n}, [id]);\n```\n\n**Do NOT use when:**\n- The calculation is simple\n- The value/function is not passed to children\n- The component does not re-render frequently',
        author: {
          id: 13,
          username: 'react_performance',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=reactperf',
          reputation: 25600,
        },
        votes: 145,
        isAccepted: true,
        createdAt: '2024-01-11T14:00:00Z',
        comments: [],
      },
    ],
    views: 4230,
    createdAt: '2024-01-11T12:00:00Z',
    updatedAt: '2024-01-11T12:00:00Z',
    hasAcceptedAnswer: true,
  },
];

const initialState = {
  questions: initialQuestions,
  currentQuestion: null,
  loading: false,
  error: null,
  filters: {
    sortBy: 'newest', // newest, votes, unanswered, active
    tags: [],
    searchQuery: '',
  },
  pagination: {
    currentPage: 1,
    questionsPerPage: 10,
    totalQuestions: initialQuestions.length,
  },
};

// Async thunks for simulating API calls
export const fetchQuestions = createAsyncThunk(
  'questions/fetchQuestions',
  async (_, { getState }) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return getState().questions.questions;
  }
);

export const fetchQuestionById = createAsyncThunk(
  'questions/fetchQuestionById',
  async (id, { getState }) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const question = getState().questions.questions.find((q) => q.id === parseInt(id));
    if (!question) throw new Error('Question not found');
    return question;
  }
);

const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    addQuestion: (state, action) => {
      const newQuestion = {
        id: state.questions.length + 1,
        ...action.payload,
        votes: 0,
        answers: [],
        views: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        hasAcceptedAnswer: false,
      };
      state.questions.unshift(newQuestion);
      state.pagination.totalQuestions += 1;
    },
    updateQuestion: (state, action) => {
      const index = state.questions.findIndex((q) => q.id === action.payload.id);
      if (index !== -1) {
        state.questions[index] = { ...state.questions[index], ...action.payload };
      }
    },
    deleteQuestion: (state, action) => {
      state.questions = state.questions.filter((q) => q.id !== action.payload);
      state.pagination.totalQuestions -= 1;
    },
    voteQuestion: (state, action) => {
      const { questionId, voteType } = action.payload;
      const question = state.questions.find((q) => q.id === questionId);
      if (question) {
        question.votes += voteType === 'up' ? 1 : -1;
      }
      if (state.currentQuestion && state.currentQuestion.id === questionId) {
        state.currentQuestion.votes += voteType === 'up' ? 1 : -1;
      }
    },
    addAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      const question = state.questions.find((q) => q.id === questionId);
      if (question) {
        const newAnswer = {
          id: question.answers.length + 1,
          ...answer,
          votes: 0,
          isAccepted: false,
          createdAt: new Date().toISOString(),
          comments: [],
        };
        question.answers.push(newAnswer);
      }
      if (state.currentQuestion && state.currentQuestion.id === questionId) {
        state.currentQuestion.answers.push({
          id: state.currentQuestion.answers.length + 1,
          ...action.payload.answer,
          votes: 0,
          isAccepted: false,
          createdAt: new Date().toISOString(),
          comments: [],
        });
      }
    },
    voteAnswer: (state, action) => {
      const { questionId, answerId, voteType } = action.payload;
      const question = state.questions.find((q) => q.id === questionId);
      if (question) {
        const answer = question.answers.find((a) => a.id === answerId);
        if (answer) {
          answer.votes += voteType === 'up' ? 1 : -1;
        }
      }
      if (state.currentQuestion && state.currentQuestion.id === questionId) {
        const answer = state.currentQuestion.answers.find((a) => a.id === answerId);
        if (answer) {
          answer.votes += voteType === 'up' ? 1 : -1;
        }
      }
    },
    acceptAnswer: (state, action) => {
      const { questionId, answerId } = action.payload;
      const question = state.questions.find((q) => q.id === questionId);
      if (question) {
        question.answers.forEach((a) => {
          a.isAccepted = a.id === answerId;
        });
        question.hasAcceptedAnswer = true;
      }
      if (state.currentQuestion && state.currentQuestion.id === questionId) {
        state.currentQuestion.answers.forEach((a) => {
          a.isAccepted = a.id === answerId;
        });
        state.currentQuestion.hasAcceptedAnswer = true;
      }
    },
    addComment: (state, action) => {
      const { questionId, answerId, comment } = action.payload;
      const question = state.questions.find((q) => q.id === questionId);
      if (question) {
        const answer = question.answers.find((a) => a.id === answerId);
        if (answer) {
          answer.comments.push({
            id: answer.comments.length + 1,
            ...comment,
            createdAt: new Date().toISOString(),
          });
        }
      }
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    setCurrentPage: (state, action) => {
      state.pagination.currentPage = action.payload;
    },
    incrementViews: (state, action) => {
      const question = state.questions.find((q) => q.id === action.payload);
      if (question) {
        question.views += 1;
      }
    },
    clearCurrentQuestion: (state) => {
      state.currentQuestion = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.questions = action.payload;
      })
      .addCase(fetchQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchQuestionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuestionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentQuestion = action.payload;
      })
      .addCase(fetchQuestionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// Selectors
export const selectAllQuestions = (state) => state.questions.questions;
export const selectCurrentQuestion = (state) => state.questions.currentQuestion;
export const selectQuestionsLoading = (state) => state.questions.loading;
export const selectQuestionsError = (state) => state.questions.error;
export const selectFilters = (state) => state.questions.filters;
export const selectPagination = (state) => state.questions.pagination;

export const selectFilteredQuestions = (state) => {
  const { questions, filters } = state.questions;
  let filtered = [...questions];

  // Apply search filter
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (q) =>
        q.title.toLowerCase().includes(query) ||
        q.body.toLowerCase().includes(query) ||
        q.tags.some((tag) => tag.toLowerCase().includes(query))
    );
  }

  // Apply tag filter
  if (filters.tags.length > 0) {
    filtered = filtered.filter((q) =>
      filters.tags.some((tag) => q.tags.includes(tag))
    );
  }

  // Apply sorting
  switch (filters.sortBy) {
    case 'votes':
      filtered.sort((a, b) => b.votes - a.votes);
      break;
    case 'unanswered':
      filtered = filtered.filter((q) => q.answers.length === 0);
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'active':
      filtered.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
      break;
    case 'newest':
    default:
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
  }

  return filtered;
};

export const {
  addQuestion,
  updateQuestion,
  deleteQuestion,
  voteQuestion,
  addAnswer,
  voteAnswer,
  acceptAnswer,
  addComment,
  setFilters,
  setSearchQuery,
  setSortBy,
  setCurrentPage,
  incrementViews,
  clearCurrentQuestion,
} = questionsSlice.actions;

export default questionsSlice.reducer;
