import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Avatar,
  Badge,
  Button,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  useColorModeValue,
  Flex,
  Wrap,
  WrapItem,
  Link,
  Divider,
  Progress,
} from '@chakra-ui/react';
import {
  FiMapPin,
  FiLink,
  FiCalendar,
  FiEdit2,
  FiStar,
  FiAward,
  FiMessageSquare,
  FiHelpCircle,
  FiCheckCircle,
} from 'react-icons/fi';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCurrentUser } from '../store/slices/authSlice';
import { selectAllUsers } from '../store/slices/usersSlice';
import { selectAllQuestions } from '../store/slices/questionsSlice';

function ProfilePage() {
  const { id } = useParams();
  const currentUser = useSelector(selectCurrentUser);
  const allUsers = useSelector(selectAllUsers);
  const questions = useSelector(selectAllQuestions);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // If no ID, show current user's profile
  const user = id
    ? allUsers.find((u) => u.id === parseInt(id)) || currentUser
    : currentUser;

  const isOwnProfile = !id || (currentUser && currentUser.id === parseInt(id));

  // Filter user's questions and answers
  const userQuestions = questions.filter(
    (q) => q.author.username === user?.username
  );
  const userAnswers = questions.flatMap((q) =>
    q.answers.filter((a) => a.author.username === user?.username)
  );
  const acceptedAnswers = userAnswers.filter((a) => a.isAccepted);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!user) {
    return (
      <Box textAlign="center" py={10}>
        <Heading size="md" color="gray.500">
          User not found
        </Heading>
      </Box>
    );
  }

  const totalBadges = user.badges.gold + user.badges.silver + user.badges.bronze;
  const reputationProgress = Math.min((user.reputation / 50000) * 100, 100);

  return (
    <Box maxW="1000px" mx="auto">
      {/* Profile Header */}
      <Box
        bg={bgColor}
        borderRadius="lg"
        border="1px"
        borderColor={borderColor}
        p={6}
        mb={6}
      >
        <Flex
          direction={{ base: 'column', md: 'row' }}
          gap={6}
          align={{ base: 'center', md: 'flex-start' }}
        >
          {/* Avatar */}
          <Avatar
            size="2xl"
            src={user.avatar}
            name={user.username}
            border="4px solid"
            borderColor="teal.500"
          />

          {/* User Info */}
          <VStack align={{ base: 'center', md: 'flex-start' }} flex={1} spacing={3}>
            <Flex
              w="full"
              justify="space-between"
              align="center"
              direction={{ base: 'column', sm: 'row' }}
              gap={2}
            >
              <Heading size="lg">{user.username}</Heading>
              {isOwnProfile && (
                <Button leftIcon={<FiEdit2 />} size="sm" variant="outline">
                  Edit Profile
                </Button>
              )}
            </Flex>

            {user.bio && (
              <Text color="gray.500" textAlign={{ base: 'center', md: 'left' }}>
                {user.bio}
              </Text>
            )}

            <HStack spacing={4} flexWrap="wrap" justify={{ base: 'center', md: 'flex-start' }}>
              {user.location && (
                <HStack color="gray.500" fontSize="sm">
                  <FiMapPin />
                  <Text>{user.location}</Text>
                </HStack>
              )}
              {user.website && (
                <HStack color="teal.500" fontSize="sm">
                  <FiLink />
                  <Link href={user.website} isExternal>
                    {user.website.replace('https://', '')}
                  </Link>
                </HStack>
              )}
              <HStack color="gray.500" fontSize="sm">
                <FiCalendar />
                <Text>Joined {formatDate(user.joinedAt)}</Text>
              </HStack>
            </HStack>

            {/* Tags */}
            {user.tags && user.tags.length > 0 && (
              <Wrap spacing={2}>
                {user.tags.map((tag) => (
                  <WrapItem key={tag}>
                    <Badge colorScheme="teal" variant="subtle">
                      {tag}
                    </Badge>
                  </WrapItem>
                ))}
              </Wrap>
            )}
          </VStack>
        </Flex>
      </Box>

      {/* Stats Cards */}
      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4} mb={6}>
        <Stat
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={4}
          textAlign="center"
        >
          <StatLabel color="gray.500">Reputation</StatLabel>
          <StatNumber color="teal.500">
            <HStack justify="center">
              <FiStar />
              <Text>{user.reputation.toLocaleString()}</Text>
            </HStack>
          </StatNumber>
          <Progress
            value={reputationProgress}
            size="xs"
            colorScheme="teal"
            mt={2}
            borderRadius="full"
          />
        </Stat>

        <Stat
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={4}
          textAlign="center"
        >
          <StatLabel color="gray.500">Questions</StatLabel>
          <StatNumber>
            <HStack justify="center">
              <FiHelpCircle />
              <Text>{user.questionsCount || userQuestions.length}</Text>
            </HStack>
          </StatNumber>
          <StatHelpText>asked</StatHelpText>
        </Stat>

        <Stat
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={4}
          textAlign="center"
        >
          <StatLabel color="gray.500">Answers</StatLabel>
          <StatNumber>
            <HStack justify="center">
              <FiMessageSquare />
              <Text>{user.answersCount || userAnswers.length}</Text>
            </HStack>
          </StatNumber>
          <StatHelpText>
            <HStack justify="center">
              <FiCheckCircle color="green" />
              <Text>{acceptedAnswers.length} accepted</Text>
            </HStack>
          </StatHelpText>
        </Stat>

        <Stat
          bg={bgColor}
          borderRadius="lg"
          border="1px"
          borderColor={borderColor}
          p={4}
          textAlign="center"
        >
          <StatLabel color="gray.500">Badges</StatLabel>
          <StatNumber>
            <HStack justify="center">
              <FiAward />
              <Text>{totalBadges}</Text>
            </HStack>
          </StatNumber>
          <HStack justify="center" mt={1}>
            <Badge colorScheme="yellow" borderRadius="full">
              {user.badges.gold}
            </Badge>
            <Badge colorScheme="gray" borderRadius="full">
              {user.badges.silver}
            </Badge>
            <Badge colorScheme="orange" borderRadius="full">
              {user.badges.bronze}
            </Badge>
          </HStack>
        </Stat>
      </SimpleGrid>

      {/* Tabs for Activity */}
      <Box
        bg={bgColor}
        borderRadius="lg"
        border="1px"
        borderColor={borderColor}
      >
        <Tabs colorScheme="teal">
          <TabList px={4}>
            <Tab>Summary</Tab>
            <Tab>Questions</Tab>
            <Tab>Answers</Tab>
            <Tab>Badges</Tab>
          </TabList>

          <TabPanels>
            {/* Summary Tab */}
            <TabPanel>
              <VStack align="stretch" spacing={4}>
                <Heading size="sm">About</Heading>
                <Text color="gray.500">
                  {user.bio || 'This user has not added a bio yet.'}
                </Text>

                <Divider />

                <Heading size="sm">Top Tags</Heading>
                {user.tags && user.tags.length > 0 ? (
                  <Wrap spacing={2}>
                    {user.tags.map((tag) => (
                      <WrapItem key={tag}>
                        <HStack
                          p={2}
                          bg={useColorModeValue('gray.50', 'gray.700')}
                          borderRadius="md"
                        >
                          <Badge colorScheme="teal">{tag}</Badge>
                          <Text fontSize="xs" color="gray.500">
                            {Math.floor(Math.random() * 50) + 5} posts
                          </Text>
                        </HStack>
                      </WrapItem>
                    ))}
                  </Wrap>
                ) : (
                  <Text color="gray.400">No tags yet</Text>
                )}

                <Divider />

                <Heading size="sm">Recent Activity</Heading>
                <Text color="gray.400" fontSize="sm">
                  Last seen {formatDate(user.lastSeen)}
                </Text>
              </VStack>
            </TabPanel>

            {/* Questions Tab */}
            <TabPanel>
              {userQuestions.length > 0 ? (
                <VStack align="stretch" spacing={3}>
                  {userQuestions.map((q) => (
                    <HStack
                      key={q.id}
                      p={3}
                      bg={useColorModeValue('gray.50', 'gray.700')}
                      borderRadius="md"
                      justify="space-between"
                    >
                      <VStack align="start" spacing={1}>
                        <Text fontWeight="medium" color="teal.500">
                          {q.title}
                        </Text>
                        <HStack fontSize="xs" color="gray.500">
                          <Text>{q.votes} votes</Text>
                          <Text>•</Text>
                          <Text>{q.answers.length} answers</Text>
                        </HStack>
                      </VStack>
                      {q.hasAcceptedAnswer && (
                        <Badge colorScheme="green">Answered</Badge>
                      )}
                    </HStack>
                  ))}
                </VStack>
              ) : (
                <Text color="gray.400" textAlign="center" py={4}>
                  No questions yet
                </Text>
              )}
            </TabPanel>

            {/* Answers Tab */}
            <TabPanel>
              {userAnswers.length > 0 ? (
                <VStack align="stretch" spacing={3}>
                  {userAnswers.slice(0, 10).map((a, index) => (
                    <HStack
                      key={index}
                      p={3}
                      bg={useColorModeValue('gray.50', 'gray.700')}
                      borderRadius="md"
                      justify="space-between"
                    >
                      <VStack align="start" spacing={1}>
                        <Text fontSize="sm" noOfLines={2}>
                          {a.body.substring(0, 100)}...
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          {a.votes} votes
                        </Text>
                      </VStack>
                      {a.isAccepted && (
                        <Badge colorScheme="green">
                          <HStack spacing={1}>
                            <FiCheckCircle />
                            <Text>Accepted</Text>
                          </HStack>
                        </Badge>
                      )}
                    </HStack>
                  ))}
                </VStack>
              ) : (
                <Text color="gray.400" textAlign="center" py={4}>
                  No answers yet
                </Text>
              )}
            </TabPanel>

            {/* Badges Tab */}
            <TabPanel>
              <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
                <VStack
                  p={4}
                  bg="yellow.50"
                  borderRadius="lg"
                  border="2px"
                  borderColor="yellow.200"
                >
                  <FiAward size={24} color="gold" />
                  <Text fontWeight="bold">Gold Badges</Text>
                  <Text fontSize="2xl" fontWeight="bold" color="yellow.600">
                    {user.badges.gold}
                  </Text>
                  <Text fontSize="xs" color="gray.500" textAlign="center">
                    Awarded for exceptional contributions
                  </Text>
                </VStack>

                <VStack
                  p={4}
                  bg="gray.50"
                  borderRadius="lg"
                  border="2px"
                  borderColor="gray.200"
                >
                  <FiAward size={24} color="silver" />
                  <Text fontWeight="bold">Silver Badges</Text>
                  <Text fontSize="2xl" fontWeight="bold" color="gray.600">
                    {user.badges.silver}
                  </Text>
                  <Text fontSize="xs" color="gray.500" textAlign="center">
                    Awarded for notable contributions
                  </Text>
                </VStack>

                <VStack
                  p={4}
                  bg="orange.50"
                  borderRadius="lg"
                  border="2px"
                  borderColor="orange.200"
                >
                  <FiAward size={24} color="orange" />
                  <Text fontWeight="bold">Bronze Badges</Text>
                  <Text fontSize="2xl" fontWeight="bold" color="orange.600">
                    {user.badges.bronze}
                  </Text>
                  <Text fontSize="xs" color="gray.500" textAlign="center">
                    Awarded for participation
                  </Text>
                </VStack>
              </SimpleGrid>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Box>
    </Box>
  );
}

export default ProfilePage;
