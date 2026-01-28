import React, { useMemo } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Button,
  Select,
  Tabs,
  TabList,
  Tab,
  Flex,
  Spinner,
  useColorModeValue,
  Badge,
} from '@chakra-ui/react';
import { FiEdit3 } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilteredQuestions,
  selectFilters,
  selectQuestionsLoading,
  setSortBy,
} from '../store/slices/questionsSlice';
import QuestionCard from '../components/QuestionCard';

function HomePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const filteredQuestions = useSelector(selectFilteredQuestions);
  const filters = useSelector(selectFilters);
  const loading = useSelector(selectQuestionsLoading);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'active', label: 'Active' },
    { value: 'votes', label: 'Most Votes' },
    { value: 'unanswered', label: 'Unanswered' },
  ];

  const stats = useMemo(() => {
    return {
      total: filteredQuestions.length,
      unanswered: filteredQuestions.filter((q) => q.answers.length === 0).length,
    };
  }, [filteredQuestions]);

  const handleSortChange = (sortBy) => {
    dispatch(setSortBy(sortBy));
  };

  return (
    <Box maxW="1200px" mx="auto">
      {/* Header */}
      <Flex
        direction={{ base: 'column', md: 'row' }}
        justify="space-between"
        align={{ base: 'flex-start', md: 'center' }}
        mb={6}
        gap={4}
      >
        <Box>
          <Heading size="lg" mb={1}>
            {filters.searchQuery ? 'Search Results' : 'All Questions'}
          </Heading>
          <HStack spacing={4}>
            <Text color="gray.500">
              {stats.total.toLocaleString()} questions
            </Text>
            {stats.unanswered > 0 && (
              <Badge colorScheme="orange">
                {stats.unanswered} unanswered
              </Badge>
            )}
          </HStack>
        </Box>

        <Button
          colorScheme="teal"
          leftIcon={<FiEdit3 />}
          onClick={() => navigate('/ask')}
        >
          Ask Question
        </Button>
      </Flex>

      {/* Filters */}
      <Box
        bg={bgColor}
        borderRadius="lg"
        border="1px"
        borderColor={borderColor}
        p={4}
        mb={6}
      >
        <Flex
          direction={{ base: 'column', sm: 'row' }}
          justify="space-between"
          align={{ base: 'flex-start', sm: 'center' }}
          gap={4}
        >
          {/* Sort Tabs */}
          <Tabs
            variant="soft-rounded"
            colorScheme="teal"
            size="sm"
            index={sortOptions.findIndex((o) => o.value === filters.sortBy)}
            onChange={(index) => handleSortChange(sortOptions[index].value)}
          >
            <TabList>
              {sortOptions.map((option) => (
                <Tab key={option.value}>{option.label}</Tab>
              ))}
            </TabList>
          </Tabs>

          {/* Mobile Sort Select */}
          <Select
            display={{ base: 'block', sm: 'none' }}
            value={filters.sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            maxW="200px"
            size="sm"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Flex>
      </Box>

      {/* Questions List */}
      {loading ? (
        <Flex justify="center" py={10}>
          <Spinner size="xl" color="teal.500" />
        </Flex>
      ) : filteredQuestions.length === 0 ? (
        <Box
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={10}
          textAlign="center"
        >
          <Heading size="md" mb={2} color="gray.500">
            No questions found
          </Heading>
          <Text color="gray.400" mb={4}>
            {filters.searchQuery
              ? 'Try adjusting your search terms'
              : 'Be the first to ask a question!'}
          </Text>
          <Button colorScheme="teal" onClick={() => navigate('/ask')}>
            Ask a Question
          </Button>
        </Box>
      ) : (
        <VStack spacing={4} align="stretch">
          {filteredQuestions.map((question) => (
            <QuestionCard key={question.id} question={question} />
          ))}
        </VStack>
      )}

      {/* Pagination Placeholder */}
      {filteredQuestions.length > 0 && (
        <Flex justify="center" mt={8}>
          <HStack spacing={2}>
            <Button size="sm" variant="outline" isDisabled>
              Previous
            </Button>
            <Button size="sm" colorScheme="teal">
              1
            </Button>
            <Button size="sm" variant="outline">
              2
            </Button>
            <Button size="sm" variant="outline">
              3
            </Button>
            <Button size="sm" variant="outline">
              Next
            </Button>
          </HStack>
        </Flex>
      )}
    </Box>
  );
}

export default HomePage;
