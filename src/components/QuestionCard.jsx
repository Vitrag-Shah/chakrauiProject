import React from 'react';
import {
  Box,
  HStack,
  VStack,
  Text,
  Badge,
  Avatar,
  Flex,
  useColorModeValue,
  Wrap,
  WrapItem,
} from '@chakra-ui/react';
import { FiMessageSquare, FiEye, FiCheckCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const StatBox = ({ icon, value, label, isHighlighted, colorScheme }) => {
  const bgColor = useColorModeValue(
    isHighlighted ? `${colorScheme}.50` : 'gray.50',
    isHighlighted ? `${colorScheme}.900` : 'gray.700'
  );
  const borderColor = useColorModeValue(
    isHighlighted ? `${colorScheme}.200` : 'gray.200',
    isHighlighted ? `${colorScheme}.700` : 'gray.600'
  );
  const textColor = isHighlighted ? `${colorScheme}.500` : 'gray.600';

  return (
    <VStack
      spacing={0}
      p={2}
      minW="50px"
      bg={bgColor}
      borderRadius="md"
      border="1px"
      borderColor={borderColor}
    >
      <HStack spacing={1}>
        {icon}
        <Text fontWeight="bold" fontSize="sm" color={textColor}>
          {value}
        </Text>
      </HStack>
      <Text fontSize="xs" color="gray.500">
        {label}
      </Text>
    </VStack>
  );
};

function QuestionCard({ question }) {
  const navigate = useNavigate();
  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBorderColor = useColorModeValue('teal.200', 'teal.600');

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
      if (diffHours === 0) {
        const diffMinutes = Math.floor(diffTime / (1000 * 60));
        return `${diffMinutes} minutes ago`;
      }
      return `${diffHours} hours ago`;
    }
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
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
      onClick={() => navigate(`/questions/${question.id}`)}
    >
      <Flex direction={{ base: 'column', md: 'row' }} gap={4}>
        {/* Stats Section */}
        <HStack spacing={2} flexShrink={0}>
          <StatBox
            value={question.votes}
            label="votes"
            isHighlighted={question.votes > 0}
            colorScheme={question.votes > 0 ? 'green' : 'gray'}
          />
          <StatBox
            icon={
              question.hasAcceptedAnswer ? (
                <FiCheckCircle color="green" />
              ) : (
                <FiMessageSquare />
              )
            }
            value={question.answers?.length || 0}
            label="answers"
            isHighlighted={question.hasAcceptedAnswer}
            colorScheme="green"
          />
          <StatBox
            icon={<FiEye size={12} />}
            value={question.views}
            label="views"
            colorScheme="gray"
          />
        </HStack>

        {/* Content Section */}
        <VStack align="stretch" flex={1} spacing={2}>
          {/* Title */}
          <Text
            fontWeight="semibold"
            fontSize="md"
            color={useColorModeValue('teal.600', 'teal.300')}
            noOfLines={2}
            _hover={{ color: 'teal.500' }}
          >
            {question.title}
          </Text>

          {/* Body Preview */}
          <Text fontSize="sm" color="gray.500" noOfLines={2}>
            {question.body.replace(/```[\s\S]*?```/g, '[code]').replace(/`[^`]+`/g, '[code]')}
          </Text>

          {/* Tags */}
          <Wrap spacing={1}>
            {question.tags.map((tag) => (
              <WrapItem key={tag}>
                <Badge
                  colorScheme="gray"
                  variant="subtle"
                  fontSize="xs"
                  px={2}
                  py={0.5}
                  borderRadius="md"
                  cursor="pointer"
                  _hover={{ colorScheme: 'teal' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/tags?tag=${tag}`);
                  }}
                >
                  {tag}
                </Badge>
              </WrapItem>
            ))}
          </Wrap>

          {/* Author & Date */}
          <Flex
            justify="flex-end"
            align="center"
            mt={1}
            flexWrap="wrap"
            gap={2}
          >
            <HStack spacing={2}>
              <Avatar
                size="xs"
                src={question.author.avatar}
                name={question.author.username}
              />
              <Text fontSize="xs" color="teal.500" fontWeight="medium">
                {question.author.username}
              </Text>
              <Text fontSize="xs" color="gray.500">
                {question.author.reputation.toLocaleString()}
              </Text>
            </HStack>
            <Text fontSize="xs" color="gray.400">
              asked {formatDate(question.createdAt)}
            </Text>
          </Flex>
        </VStack>
      </Flex>
    </Box>
  );
}

export default QuestionCard;
