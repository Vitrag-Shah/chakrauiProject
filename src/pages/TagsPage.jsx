import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Input,
  InputGroup,
  InputLeftElement,
  SimpleGrid,
  Badge,
  useColorModeValue,
  Tabs,
  TabList,
  Tab,
  Flex,
} from '@chakra-ui/react';
import { FiSearch, FiTrendingUp } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilteredTags,
  setTagSearchQuery,
  setTagFilters,
} from '../store/slices/tagsSlice';

function TagCard({ tag }) {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBorderColor = useColorModeValue('teal.200', 'teal.600');

  const formatCount = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    }
    if (count >= 1000) {
      return `${(count / 1000).toFixed(0)}K`;
    }
    return count;
  };

  return (
    <Box
      bg={bgColor}
      borderRadius="lg"
      border="1px"
      borderColor={borderColor}
      p={4}
      cursor="pointer"
      transition="all 0.2s"
      _hover={{
        borderColor: hoverBorderColor,
        transform: 'translateY(-2px)',
        boxShadow: 'md',
      }}
      onClick={() => navigate(`/?tag=${tag.name}`)}
    >
      <VStack align="start" spacing={3}>
        <Badge
          colorScheme="teal"
          fontSize="sm"
          px={2}
          py={1}
          borderRadius="md"
        >
          {tag.name}
        </Badge>

        <Text fontSize="sm" color="gray.500" noOfLines={3}>
          {tag.description}
        </Text>

        <HStack justify="space-between" w="full">
          <Text fontSize="xs" color="gray.400">
            {formatCount(tag.count)} questions
          </Text>
          <HStack spacing={1} color="gray.400">
            <FiTrendingUp size={12} />
            <Text fontSize="xs">
              {Math.floor(Math.random() * 100) + 10} today
            </Text>
          </HStack>
        </HStack>

        {/* Related Tags */}
        {tag.related && tag.related.length > 0 && (
          <HStack spacing={1} flexWrap="wrap">
            <Text fontSize="xs" color="gray.400">
              Related:
            </Text>
            {tag.related.slice(0, 3).map((relatedTag) => (
              <Badge
                key={relatedTag}
                size="sm"
                variant="subtle"
                colorScheme="gray"
                cursor="pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/?tag=${relatedTag}`);
                }}
              >
                {relatedTag}
              </Badge>
            ))}
          </HStack>
        )}
      </VStack>
    </Box>
  );
}

function TagsPage() {
  const dispatch = useDispatch();
  const filteredTags = useSelector(selectFilteredTags);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const sortOptions = [
    { value: 'popular', label: 'Popular' },
    { value: 'name', label: 'Name' },
  ];

  const handleSearchChange = (e) => {
    dispatch(setTagSearchQuery(e.target.value));
  };

  const handleSortChange = (index) => {
    dispatch(setTagFilters({ sortBy: sortOptions[index].value }));
  };

  return (
    <Box maxW="1200px" mx="auto">
      {/* Header */}
      <Box mb={6}>
        <Heading size="lg" mb={2}>
          Tags
        </Heading>
        <Text color="gray.500">
          A tag is a keyword or label that categorizes your question with other,
          similar questions. Using the right tags makes it easier for others to
          find and answer your question.
        </Text>
      </Box>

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
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align={{ base: 'stretch', md: 'center' }}
          gap={4}
        >
          <InputGroup maxW={{ md: '300px' }}>
            <InputLeftElement pointerEvents="none">
              <FiSearch color="gray" />
            </InputLeftElement>
            <Input
              placeholder="Filter by tag name..."
              onChange={handleSearchChange}
            />
          </InputGroup>

          <Tabs
            variant="soft-rounded"
            colorScheme="teal"
            size="sm"
            onChange={handleSortChange}
          >
            <TabList>
              {sortOptions.map((option) => (
                <Tab key={option.value}>{option.label}</Tab>
              ))}
            </TabList>
          </Tabs>
        </Flex>
      </Box>

      {/* Tags Grid */}
      {filteredTags.length === 0 ? (
        <Box
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={10}
          textAlign="center"
        >
          <Heading size="md" mb={2} color="gray.500">
            No tags found
          </Heading>
          <Text color="gray.400">
            Try adjusting your search terms
          </Text>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3, xl: 4 }} spacing={4}>
          {filteredTags.map((tag) => (
            <TagCard key={tag.name} tag={tag} />
          ))}
        </SimpleGrid>
      )}

      {/* Stats */}
      <Text
        textAlign="center"
        color="gray.500"
        mt={6}
        fontSize="sm"
      >
        Showing {filteredTags.length} tags
      </Text>
    </Box>
  );
}

export default TagsPage;
