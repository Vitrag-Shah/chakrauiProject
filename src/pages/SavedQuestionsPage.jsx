import React from 'react';
import {
  Box,
  VStack,
  Heading,
  Text,
  Button,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiBookmark } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectSavedQuestions } from '../store/slices/authSlice';
import { selectAllQuestions } from '../store/slices/questionsSlice';
import QuestionCard from '../components/QuestionCard';

function SavedQuestionsPage() {
  const navigate = useNavigate();
  const savedQuestionIds = useSelector(selectSavedQuestions);
  const allQuestions = useSelector(selectAllQuestions);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const savedQuestions = allQuestions.filter((q) =>
    savedQuestionIds.includes(q.id)
  );

  return (
    <Box maxW="1200px" mx="auto">
      {/* Header */}
      <Box mb={6}>
        <Heading size="lg" mb={2}>
          Saved Questions
        </Heading>
        <Text color="gray.500">
          Questions you've bookmarked for later reference
        </Text>
      </Box>

      {/* Questions List */}
      {savedQuestions.length === 0 ? (
        <Box
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={10}
          textAlign="center"
        >
          <FiBookmark size={48} color="gray" style={{ margin: '0 auto 16px' }} />
          <Heading size="md" mb={2} color="gray.500">
            No saved questions yet
          </Heading>
          <Text color="gray.400" mb={4}>
            Click the bookmark icon on any question to save it for later
          </Text>
          <Button colorScheme="teal" onClick={() => navigate('/')}>
            Browse Questions
          </Button>
        </Box>
      ) : (
        <VStack spacing={4} align="stretch">
          <Text color="gray.500" fontSize="sm">
            {savedQuestions.length} saved question{savedQuestions.length !== 1 ? 's' : ''}
          </Text>
          {savedQuestions.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </VStack>
      )}
    </Box>
  );
}

export default SavedQuestionsPage;
