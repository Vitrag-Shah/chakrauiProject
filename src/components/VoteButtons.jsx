import React from 'react';
import { VStack, IconButton, Text, useColorModeValue, Tooltip } from '@chakra-ui/react';
import { FiChevronUp, FiChevronDown, FiBookmark } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectVotedQuestions,
  selectVotedAnswers,
  recordQuestionVote,
  recordAnswerVote,
  selectSavedQuestions,
  saveQuestion,
  unsaveQuestion,
} from '../store/slices/authSlice';
import { voteQuestion, voteAnswer } from '../store/slices/questionsSlice';

function VoteButtons({
  votes,
  questionId,
  answerId,
  onVote,
  showSave = false,
  size = 'md',
}) {
  const dispatch = useDispatch();
  const votedQuestions = useSelector(selectVotedQuestions);
  const votedAnswers = useSelector(selectVotedAnswers);
  const savedQuestions = useSelector(selectSavedQuestions);

  const isQuestionVote = !answerId;
  const currentVote = isQuestionVote
    ? votedQuestions[questionId]
    : votedAnswers[answerId];
  const isSaved = savedQuestions.includes(questionId);

  const upvoteColor = useColorModeValue('green.500', 'green.300');
  const downvoteColor = useColorModeValue('red.500', 'red.300');
  const savedColor = useColorModeValue('yellow.500', 'yellow.300');

  const handleVote = (voteType) => {
    if (isQuestionVote) {
      dispatch(voteQuestion({ questionId, voteType }));
      dispatch(recordQuestionVote({ questionId, voteType }));
    } else {
      dispatch(voteAnswer({ questionId, answerId, voteType }));
      dispatch(recordAnswerVote({ answerId, voteType }));
    }
    if (onVote) onVote(voteType);
  };

  const handleSave = () => {
    if (isSaved) {
      dispatch(unsaveQuestion(questionId));
    } else {
      dispatch(saveQuestion(questionId));
    }
  };

  const buttonSize = size === 'sm' ? 'sm' : 'md';
  const iconSize = size === 'sm' ? 16 : 20;
  const fontSize = size === 'sm' ? 'md' : 'xl';

  return (
    <VStack spacing={0}>
      <Tooltip label="Upvote" placement="left">
        <IconButton
          icon={<FiChevronUp size={iconSize} />}
          variant="ghost"
          size={buttonSize}
          aria-label="Upvote"
          color={currentVote === 'up' ? upvoteColor : 'gray.400'}
          _hover={{ color: upvoteColor, bg: 'green.50' }}
          onClick={() => handleVote('up')}
        />
      </Tooltip>

      <Text
        fontSize={fontSize}
        fontWeight="bold"
        color={
          votes > 0
            ? upvoteColor
            : votes < 0
            ? downvoteColor
            : 'gray.500'
        }
      >
        {votes}
      </Text>

      <Tooltip label="Downvote" placement="left">
        <IconButton
          icon={<FiChevronDown size={iconSize} />}
          variant="ghost"
          size={buttonSize}
          aria-label="Downvote"
          color={currentVote === 'down' ? downvoteColor : 'gray.400'}
          _hover={{ color: downvoteColor, bg: 'red.50' }}
          onClick={() => handleVote('down')}
        />
      </Tooltip>

      {showSave && (
        <Tooltip label={isSaved ? 'Unsave' : 'Save'} placement="left">
          <IconButton
            icon={<FiBookmark size={iconSize - 4} />}
            variant="ghost"
            size={buttonSize}
            aria-label={isSaved ? 'Unsave' : 'Save'}
            color={isSaved ? savedColor : 'gray.400'}
            fill={isSaved ? savedColor : 'none'}
            _hover={{ color: savedColor }}
            onClick={handleSave}
            mt={2}
          />
        </Tooltip>
      )}
    </VStack>
  );
}

export default VoteButtons;
