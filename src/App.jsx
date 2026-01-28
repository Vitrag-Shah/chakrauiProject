import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Box, Flex, useColorModeValue } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { selectSidebarOpen } from './store/slices/uiSlice';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Pages
import HomePage from './pages/HomePage';
import QuestionDetailPage from './pages/QuestionDetailPage';
import AskQuestionPage from './pages/AskQuestionPage';
import TagsPage from './pages/TagsPage';
import UsersPage from './pages/UsersPage';
import ProfilePage from './pages/ProfilePage';
import SavedQuestionsPage from './pages/SavedQuestionsPage';

function App() {
  const sidebarOpen = useSelector(selectSidebarOpen);
  const bgColor = useColorModeValue('gray.50', 'gray.900');

  return (
    <Box minH="100vh" bg={bgColor}>
      <Navbar />
      <Flex>
        <Sidebar />
        <Box
          as="main"
          flex="1"
          ml={{ base: 0, md: sidebarOpen ? '240px' : '70px' }}
          mt="60px"
          p={{ base: 4, md: 6 }}
          transition="margin-left 0.3s ease"
          minH="calc(100vh - 60px)"
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/questions" element={<HomePage />} />
            <Route path="/questions/:id" element={<QuestionDetailPage />} />
            <Route path="/ask" element={<AskQuestionPage />} />
            <Route path="/tags" element={<TagsPage />} />
            <Route path="/users" element={<UsersPage />} />
            <Route path="/users/:id" element={<ProfilePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/saved" element={<SavedQuestionsPage />} />
          </Routes>
        </Box>
      </Flex>
    </Box>
  );
}

export default App;
