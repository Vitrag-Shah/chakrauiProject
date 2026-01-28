import React, { useEffect, useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Badge,
  Avatar,
  Button,
  Divider,
  Textarea,
  Flex,
  useColorModeValue,
  Wrap,
  WrapItem,
  IconButton,
  Tooltip,
  useToast,
  Alert,
  AlertIcon,
  Spinner,
  Code,
} from '@chakra-ui/react';
import {
  FiCheck,
  FiShare2,
  FiFlag,
  FiEdit2,
  FiClock,
  FiEye,
  FiMessageSquare,
} from 'react-icons/fi';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectCurrentQuestion,
  fetchQuestionById,
  addAnswer,
  acceptAnswer,
  incrementViews,
  clearCurrentQuestion,
} from '../store/slices/questionsSlice';
import { selectCurrentUser } from '../store/slices/authSlice';
import VoteButtons from '../components/VoteButtons';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const renderContent = (content) => {
  // Simple code block rendering
  const parts = content.split(/(```[\s\S]*?```)/g);
  return parts.map((part, index) => {
    if (part.startsWith('```')) {
      const code = part.replace(/```\w*\n?/g, '').replace(/```$/g, '');
      return (
        <Code
          key={index}
          display="block"
          whiteSpace="pre"
          p={4}
          my={2}
          borderRadius="md"
          fontSize="sm"
          overflowX="auto"
        >
          {code}
        </Code>
      );
    }
    // Handle inline code
    const inlineParts = part.split(/(`[^`]+`)/g);
    return (
      <Text key={index} as="span" whiteSpace="pre-wrap">
        {inlineParts.map((inline, i) => {
          if (inline.startsWith('`') && inline.endsWith('`')) {
            return (
              <Code key={i} px={1} fontSize="sm">
                {inline.slice(1, -1)}
              </Code>
            );
          }
          return inline;
        })}
      </Text>
    );
  });
};

function AnswerCard({ answer, questionId, isQuestionAuthor }) {
  const dispatch = useDispatch();
  const toast = useToast();
  const bgColor = useColorModeValue('white', 'gray.800');
  const acceptedBg = useColorModeValue('green.50', 'green.900');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const acceptedBorderColor = useColorModeValue('green.200', 'green.700');

  const handleAccept = () => {
    dispatch(acceptAnswer({ questionId, answerId: answer.id }));
    toast({
      title: 'Answer accepted',
      status: 'success',
      duration: 2000,
    });
  };

  return (
    <Box
      bg={answer.isAccepted ? acceptedBg : bgColor}
      borderRadius="lg"
      border="2px"
      borderColor={answer.isAccepted ? acceptedBorderColor : borderColor}
      p={5}
    >
      <Flex gap={4}>
        {/* Vote Buttons */}
        <VoteButtons
          votes={answer.votes}
          questionId={questionId}
          answerId={answer.id}
          size="sm"
        />

        {/* Answer Content */}
        <VStack align="stretch" flex={1} spacing={4}>
          {answer.isAccepted && (
            <HStack color="green.500">
              <FiCheck />
              <Text fontSize="sm" fontWeight="bold">
                Accepted Answer
              </Text>
            </HStack>
          )}

          <Box fontSize="md" lineHeight="tall">
            {renderContent(answer.body)}
          </Box>

          {/* Answer Footer */}
          <Flex justify="space-between" align="center" flexWrap="wrap" gap={2}>
            <HStack spacing={2}>
              {isQuestionAuthor && !answer.isAccepted && (
                <Tooltip label="Accept this answer">
                  <IconButton
                    icon={<FiCheck />}
                    size="sm"
                    variant="outline"
                    colorScheme="green"
                    aria-label="Accept answer"
                    onClick={handleAccept}
                  />
                </Tooltip>
              )}
              <IconButton
                icon={<FiShare2 />}
                size="sm"
                variant="ghost"
                aria-label="Share"
              />
              <IconButton
                icon={<FiFlag />}
                size="sm"
                variant="ghost"
                aria-label="Report"
              />
            </HStack>

            <HStack
              p={2}
              bg={useColorModeValue('gray.50', 'gray.700')}
              borderRadius="md"
              spacing={3}
            >
              <Avatar
                size="sm"
                src={answer.author.avatar}
                name={answer.author.username}
              />
              <VStack align="start" spacing={0}>
                <Text fontSize="sm" color="teal.500" fontWeight="medium">
                  {answer.author.username}
                </Text>
                <HStack spacing={2} fontSize="xs" color="gray.500">
                  <Text>{answer.author.reputation.toLocaleString()} rep</Text>
                  <Text>answered {formatDate(answer.createdAt)}</Text>
                </HStack>
              </VStack>
            </HStack>
          </Flex>

          {/* Comments */}
          {answer.comments && answer.comments.length > 0 && (
            <VStack
              align="stretch"
              spacing={2}
              pt={3}
              borderTop="1px"
              borderColor={borderColor}
            >
              {answer.comments.map((comment) => (
                <HStack key={comment.id} fontSize="sm" color="gray.600">
                  <Text>{comment.text}</Text>
                  <Text color="teal.500">– {comment.author}</Text>
                  <Text color="gray.400">{formatDate(comment.createdAt)}</Text>
                </HStack>
              ))}
            </VStack>
          )}
        </VStack>
      </Flex>
    </Box>
  );
}

function QuestionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();

  const question = useSelector(selectCurrentQuestion);
  const currentUser = useSelector(selectCurrentUser);
  const [answerText, setAnswerText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  useEffect(() => {
    dispatch(fetchQuestionById(id));
    dispatch(incrementViews(parseInt(id)));

    return () => {
      dispatch(clearCurrentQuestion());
    };
  }, [dispatch, id]);

  const handleSubmitAnswer = () => {
    if (!answerText.trim()) {
      toast({
        title: 'Please enter your answer',
        status: 'warning',
        duration: 2000,
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      dispatch(
        addAnswer({
          questionId: parseInt(id),
          answer: {
            body: answerText,
            author: {
              id: currentUser.id,
              username: currentUser.username,
              avatar: currentUser.avatar,
              reputation: currentUser.reputation,
            },
          },
        })
      );

      setAnswerText('');
      setIsSubmitting(false);
      toast({
        title: 'Answer posted successfully!',
        status: 'success',
        duration: 2000,
      });
    }, 500);
  };

  if (!question) {
    return (
      <Flex justify="center" align="center" h="50vh">
        <Spinner size="xl" color="teal.500" />
      </Flex>
    );
  }

  const isQuestionAuthor = currentUser?.id === question.author.id;

  return (
    <Box maxW="1000px" mx="auto">
      {/* Question Header */}
      <Box mb={6}>
        <Heading size="lg" mb={3}>
          {question.title}
        </Heading>

        <HStack spacing={4} color="gray.500" fontSize="sm" flexWrap="wrap">
          <HStack>
            <FiClock />
            <Text>Asked {formatDate(question.createdAt)}</Text>
          </HStack>
          <HStack>
            <FiEye />
            <Text>Viewed {question.views.toLocaleString()} times</Text>
          </HStack>
          <HStack>
            <FiMessageSquare />
            <Text>{question.answers.length} answers</Text>
          </HStack>
        </HStack>
      </Box>

      <Divider mb={6} />

      {/* Question Body */}
      <Box
        bg={bgColor}
        borderRadius="lg"
        border="1px"
        borderColor={borderColor}
        p={5}
        mb={6}
      >
        <Flex gap={4}>
          {/* Vote Buttons */}
          <VoteButtons
            votes={question.votes}
            questionId={question.id}
            showSave
          />

          {/* Question Content */}
          <VStack align="stretch" flex={1} spacing={4}>
            <Box fontSize="md" lineHeight="tall">
              {renderContent(question.body)}
            </Box>

            {/* Tags */}
            <Wrap spacing={2}>
              {question.tags.map((tag) => (
                <WrapItem key={tag}>
                  <Badge
                    colorScheme="gray"
                    variant="subtle"
                    px={2}
                    py={1}
                    borderRadius="md"
                    cursor="pointer"
                    _hover={{ colorScheme: 'teal' }}
                    onClick={() => navigate(`/tags?tag=${tag}`)}
                  >
                    {tag}
                  </Badge>
                </WrapItem>
              ))}
            </Wrap>

            {/* Question Footer */}
            <Flex justify="space-between" align="center" flexWrap="wrap" gap={2}>
              <HStack spacing={2}>
                <Button size="sm" variant="ghost" leftIcon={<FiShare2 />}>
                  Share
                </Button>
                <Button size="sm" variant="ghost" leftIcon={<FiEdit2 />}>
                  Edit
                </Button>
                <Button size="sm" variant="ghost" leftIcon={<FiFlag />}>
                  Report
                </Button>
              </HStack>

              <HStack
                p={3}
                bg={useColorModeValue('teal.50', 'teal.900')}
                borderRadius="md"
                spacing={3}
              >
                <Avatar
                  size="sm"
                  src={question.author.avatar}
                  name={question.author.username}
                />
                <VStack align="start" spacing={0}>
                  <Text fontSize="sm" color="teal.600" fontWeight="medium">
                    {question.author.username}
                  </Text>
                  <Text fontSize="xs" color="gray.500">
                    {question.author.reputation.toLocaleString()} reputation
                  </Text>
                </VStack>
              </HStack>
            </Flex>
          </VStack>
        </Flex>
      </Box>

      {/* Answers Section */}
      <Box mb={6}>
        <Heading size="md" mb={4}>
          {question.answers.length} Answer{question.answers.length !== 1 ? 's' : ''}
        </Heading>

        {question.hasAcceptedAnswer && (
          <Alert status="success" borderRadius="md" mb={4}>
            <AlertIcon />
            This question has an accepted answer
          </Alert>
        )}

        <VStack spacing={4} align="stretch">
          {question.answers
            .sort((a, b) => {
              // Sort accepted answer first, then by votes
              if (a.isAccepted) return -1;
              if (b.isAccepted) return 1;
              return b.votes - a.votes;
            })
            .map((answer) => (
              <AnswerCard
                key={answer.id}
                answer={answer}
                questionId={question.id}
                isQuestionAuthor={isQuestionAuthor}
              />
            ))}
        </VStack>
      </Box>

      {/* Post Answer Section */}
      <Box
        bg={bgColor}
        borderRadius="lg"
        border="1px"
        borderColor={borderColor}
        p={5}
      >
        <Heading size="md" mb={4}>
          Your Answer
        </Heading>

        <Textarea
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
          placeholder="Write your answer here... You can use markdown for code blocks (```code```)"
          minH="200px"
          mb={4}
        />

        <HStack justify="space-between">
          <Text fontSize="sm" color="gray.500">
            Use ``` for code blocks
          </Text>
          <Button
            colorScheme="teal"
            onClick={handleSubmitAnswer}
            isLoading={isSubmitting}
            loadingText="Posting..."
          >
            Post Your Answer
          </Button>
        </HStack>
      </Box>
    </Box>
  );
}

export default QuestionDetailPage;
