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
  Avatar,
  Badge,
  useColorModeValue,
  Tabs,
  TabList,
  Tab,
  Flex,
  Wrap,
  WrapItem,
} from '@chakra-ui/react';
import { FiSearch, FiStar, FiAward, FiMessageSquare, FiHelpCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectFilteredUsers,
  setUserSearchQuery,
  setUserFilters,
} from '../store/slices/usersSlice';

function UserCard({ user }) {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBorderColor = useColorModeValue('teal.200', 'teal.600');

  const formatReputation = (rep) => {
    if (rep >= 1000) {
      return `${(rep / 1000).toFixed(1)}K`;
    }
    return rep;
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
      onClick={() => navigate(`/users/${user.id}`)}
    >
      <HStack spacing={4} align="start">
        <Avatar
          size="lg"
          src={user.avatar}
          name={user.username}
        />

        <VStack align="start" spacing={2} flex={1}>
          <Text fontWeight="bold" color="teal.500">
            {user.username}
          </Text>

          {user.location && (
            <Text fontSize="sm" color="gray.500" noOfLines={1}>
              {user.location}
            </Text>
          )}

          {/* Reputation & Badges */}
          <HStack spacing={3}>
            <HStack spacing={1}>
              <FiStar color="gold" />
              <Text fontSize="sm" fontWeight="bold">
                {formatReputation(user.reputation)}
              </Text>
            </HStack>

            <HStack spacing={1}>
              <Badge colorScheme="yellow" borderRadius="full" px={2}>
                {user.badges.gold}
              </Badge>
              <Badge colorScheme="gray" borderRadius="full" px={2}>
                {user.badges.silver}
              </Badge>
              <Badge colorScheme="orange" borderRadius="full" px={2}>
                {user.badges.bronze}
              </Badge>
            </HStack>
          </HStack>

          {/* Stats */}
          <HStack spacing={4} fontSize="xs" color="gray.500">
            <HStack>
              <FiHelpCircle />
              <Text>{user.questionsCount} questions</Text>
            </HStack>
            <HStack>
              <FiMessageSquare />
              <Text>{user.answersCount} answers</Text>
            </HStack>
          </HStack>

          {/* Tags */}
          {user.tags && user.tags.length > 0 && (
            <Wrap spacing={1}>
              {user.tags.slice(0, 4).map((tag) => (
                <WrapItem key={tag}>
                  <Badge
                    size="sm"
                    variant="subtle"
                    colorScheme="gray"
                    fontSize="xs"
                  >
                    {tag}
                  </Badge>
                </WrapItem>
              ))}
            </Wrap>
          )}
        </VStack>
      </HStack>
    </Box>
  );
}

function UsersPage() {
  const dispatch = useDispatch();
  const filteredUsers = useSelector(selectFilteredUsers);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const sortOptions = [
    { value: 'reputation', label: 'Reputation' },
    { value: 'newest', label: 'New Users' },
    { value: 'name', label: 'Name' },
  ];

  const handleSearchChange = (e) => {
    dispatch(setUserSearchQuery(e.target.value));
  };

  const handleSortChange = (index) => {
    dispatch(setUserFilters({ sortBy: sortOptions[index].value }));
  };

  return (
    <Box maxW="1200px" mx="auto">
      {/* Header */}
      <Box mb={6}>
        <Heading size="lg" mb={2}>
          Users
        </Heading>
        <Text color="gray.500">
          Connect with developers from around the world and learn from their expertise.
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
              placeholder="Filter by user..."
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

      {/* Leaderboard */}
      <Box
        bg={bgColor}
        borderRadius="lg"
        border="1px"
        borderColor={borderColor}
        p={4}
        mb={6}
      >
        <HStack mb={4}>
          <FiAward color="gold" />
          <Heading size="sm">Top Contributors</Heading>
        </HStack>
        <HStack spacing={4} overflowX="auto" pb={2}>
          {filteredUsers.slice(0, 5).map((user, index) => (
            <HStack
              key={user.id}
              p={3}
              bg={useColorModeValue('gray.50', 'gray.700')}
              borderRadius="md"
              minW="150px"
              cursor="pointer"
              _hover={{ bg: useColorModeValue('gray.100', 'gray.600') }}
            >
              <Text
                fontWeight="bold"
                fontSize="lg"
                color={
                  index === 0
                    ? 'yellow.500'
                    : index === 1
                    ? 'gray.400'
                    : index === 2
                    ? 'orange.400'
                    : 'gray.500'
                }
              >
                #{index + 1}
              </Text>
              <Avatar size="sm" src={user.avatar} name={user.username} />
              <VStack align="start" spacing={0}>
                <Text fontSize="sm" fontWeight="medium" noOfLines={1}>
                  {user.username}
                </Text>
                <Text fontSize="xs" color="gray.500">
                  {(user.reputation / 1000).toFixed(1)}K
                </Text>
              </VStack>
            </HStack>
          ))}
        </HStack>
      </Box>

      {/* Users Grid */}
      {filteredUsers.length === 0 ? (
        <Box
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={10}
          textAlign="center"
        >
          <Heading size="md" mb={2} color="gray.500">
            No users found
          </Heading>
          <Text color="gray.400">
            Try adjusting your search terms
          </Text>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={4}>
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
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
        Showing {filteredUsers.length} users
      </Text>
    </Box>
  );
}

export default UsersPage;
