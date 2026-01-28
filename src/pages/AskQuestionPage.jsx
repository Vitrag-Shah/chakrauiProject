import React, { useState } from 'react';
import {
  Box,
  VStack,
  HStack,
  Heading,
  Text,
  Input,
  Textarea,
  Button,
  FormControl,
  FormLabel,
  FormHelperText,
  FormErrorMessage,
  Tag,
  TagLabel,
  TagCloseButton,
  Wrap,
  WrapItem,
  useColorModeValue,
  useToast,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Flex,
  Divider,
  List,
  ListItem,
  ListIcon,
} from '@chakra-ui/react';
import { FiCheck, FiX, FiAlertCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addQuestion } from '../store/slices/questionsSlice';
import { selectCurrentUser } from '../store/slices/authSlice';
import { selectAllTags } from '../store/slices/tagsSlice';

const suggestedTags = [
  'javascript',
  'react',
  'css',
  'nodejs',
  'typescript',
  'python',
  'html',
  'redux',
];

function AskQuestionPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const toast = useToast();
  const currentUser = useSelector(selectCurrentUser);
  const allTags = useSelector(selectAllTags);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const tipsBg = useColorModeValue('blue.50', 'blue.900');

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.length < 15) {
      newErrors.title = 'Title must be at least 15 characters';
    }

    if (!body.trim()) {
      newErrors.body = 'Body is required';
    } else if (body.length < 30) {
      newErrors.body = 'Please provide more details (at least 30 characters)';
    }

    if (tags.length === 0) {
      newErrors.tags = 'At least one tag is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddTag = (tag) => {
    const normalizedTag = tag.toLowerCase().trim();
    if (normalizedTag && !tags.includes(normalizedTag) && tags.length < 5) {
      setTags([...tags, normalizedTag]);
      setTagInput('');
      if (errors.tags) {
        setErrors({ ...errors, tags: null });
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag(tagInput);
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      handleRemoveTag(tags[tags.length - 1]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: 'Please fix the errors',
        status: 'error',
        duration: 3000,
      });
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    dispatch(
      addQuestion({
        title,
        body,
        tags,
        author: {
          id: currentUser.id,
          username: currentUser.username,
          avatar: currentUser.avatar,
          reputation: currentUser.reputation,
        },
      })
    );

    setIsSubmitting(false);

    toast({
      title: 'Question posted successfully!',
      description: 'Your question is now live.',
      status: 'success',
      duration: 3000,
    });

    navigate('/');
  };

  return (
    <Box maxW="900px" mx="auto">
      {/* Header */}
      <Heading size="lg" mb={2}>
        Ask a public question
      </Heading>
      <Text color="gray.500" mb={6}>
        Get help from the community by asking a clear, detailed question
      </Text>

      <Flex gap={6} direction={{ base: 'column', lg: 'row' }}>
        {/* Main Form */}
        <Box flex={1}>
          <form onSubmit={handleSubmit}>
            <VStack spacing={6} align="stretch">
              {/* Title */}
              <Box
                bg={bgColor}
                borderRadius="lg"
                border="1px"
                borderColor={borderColor}
                p={5}
              >
                <FormControl isInvalid={!!errors.title}>
                  <FormLabel fontWeight="bold">Title</FormLabel>
                  <FormHelperText mb={2}>
                    Be specific and imagine you're asking a question to another person
                  </FormHelperText>
                  <Input
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (errors.title) setErrors({ ...errors, title: null });
                    }}
                    placeholder="e.g. How to center a div using Flexbox?"
                    size="lg"
                  />
                  <FormErrorMessage>{errors.title}</FormErrorMessage>
                  <Text fontSize="xs" color="gray.500" mt={1}>
                    {title.length}/150 characters
                  </Text>
                </FormControl>
              </Box>

              {/* Body */}
              <Box
                bg={bgColor}
                borderRadius="lg"
                border="1px"
                borderColor={borderColor}
                p={5}
              >
                <FormControl isInvalid={!!errors.body}>
                  <FormLabel fontWeight="bold">Body</FormLabel>
                  <FormHelperText mb={2}>
                    Include all the information someone would need to answer your question.
                    Use ``` for code blocks.
                  </FormHelperText>
                  <Textarea
                    value={body}
                    onChange={(e) => {
                      setBody(e.target.value);
                      if (errors.body) setErrors({ ...errors, body: null });
                    }}
                    placeholder="Describe your problem in detail...

```javascript
// Include relevant code
const example = 'code';
```

What have you tried? What error are you getting?"
                    minH="250px"
                    fontFamily="mono"
                  />
                  <FormErrorMessage>{errors.body}</FormErrorMessage>
                </FormControl>
              </Box>

              {/* Tags */}
              <Box
                bg={bgColor}
                borderRadius="lg"
                border="1px"
                borderColor={borderColor}
                p={5}
              >
                <FormControl isInvalid={!!errors.tags}>
                  <FormLabel fontWeight="bold">Tags</FormLabel>
                  <FormHelperText mb={2}>
                    Add up to 5 tags to describe what your question is about
                  </FormHelperText>

                  <Box
                    border="1px"
                    borderColor={errors.tags ? 'red.500' : borderColor}
                    borderRadius="md"
                    p={2}
                    _focusWithin={{
                      borderColor: 'teal.500',
                      boxShadow: '0 0 0 1px var(--chakra-colors-teal-500)',
                    }}
                  >
                    <Wrap spacing={2}>
                      {tags.map((tag) => (
                        <WrapItem key={tag}>
                          <Tag colorScheme="teal" size="md">
                            <TagLabel>{tag}</TagLabel>
                            <TagCloseButton onClick={() => handleRemoveTag(tag)} />
                          </Tag>
                        </WrapItem>
                      ))}
                      <WrapItem flex={1}>
                        <Input
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyDown={handleTagInputKeyDown}
                          placeholder={tags.length < 5 ? 'Add tag...' : ''}
                          variant="unstyled"
                          size="sm"
                          isDisabled={tags.length >= 5}
                          minW="100px"
                        />
                      </WrapItem>
                    </Wrap>
                  </Box>

                  <FormErrorMessage>{errors.tags}</FormErrorMessage>

                  {/* Suggested Tags */}
                  <Box mt={3}>
                    <Text fontSize="sm" color="gray.500" mb={2}>
                      Suggested tags:
                    </Text>
                    <Wrap spacing={2}>
                      {suggestedTags
                        .filter((tag) => !tags.includes(tag))
                        .slice(0, 5)
                        .map((tag) => (
                          <WrapItem key={tag}>
                            <Tag
                              size="sm"
                              variant="outline"
                              cursor="pointer"
                              _hover={{ bg: 'teal.50', borderColor: 'teal.500' }}
                              onClick={() => handleAddTag(tag)}
                            >
                              + {tag}
                            </Tag>
                          </WrapItem>
                        ))}
                    </Wrap>
                  </Box>
                </FormControl>
              </Box>

              {/* Submit */}
              <HStack spacing={4}>
                <Button
                  type="submit"
                  colorScheme="teal"
                  size="lg"
                  isLoading={isSubmitting}
                  loadingText="Posting..."
                >
                  Post Your Question
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => navigate('/')}
                >
                  Cancel
                </Button>
              </HStack>
            </VStack>
          </form>
        </Box>

        {/* Tips Sidebar */}
        <Box
          w={{ base: 'full', lg: '280px' }}
          flexShrink={0}
        >
          <Box
            bg={tipsBg}
            borderRadius="lg"
            p={5}
            position={{ lg: 'sticky' }}
            top={{ lg: '80px' }}
          >
            <Heading size="sm" mb={4}>
              Writing a good question
            </Heading>
            <List spacing={3} fontSize="sm">
              <ListItem>
                <HStack align="start">
                  <ListIcon as={FiCheck} color="green.500" mt={1} />
                  <Text>Summarize your problem in a one-line title</Text>
                </HStack>
              </ListItem>
              <ListItem>
                <HStack align="start">
                  <ListIcon as={FiCheck} color="green.500" mt={1} />
                  <Text>Describe what you've tried and what you expected to happen</Text>
                </HStack>
              </ListItem>
              <ListItem>
                <HStack align="start">
                  <ListIcon as={FiCheck} color="green.500" mt={1} />
                  <Text>Include relevant code with proper formatting</Text>
                </HStack>
              </ListItem>
              <ListItem>
                <HStack align="start">
                  <ListIcon as={FiCheck} color="green.500" mt={1} />
                  <Text>Add tags to help others find your question</Text>
                </HStack>
              </ListItem>
            </List>

            <Divider my={4} />

            <VStack spacing={2} align="start" fontSize="sm">
              <HStack color="red.500">
                <FiX />
                <Text fontWeight="medium">Avoid</Text>
              </HStack>
              <Text color="gray.600">
                • Asking multiple questions at once
              </Text>
              <Text color="gray.600">
                • Posting images of code
              </Text>
              <Text color="gray.600">
                • Vague titles like "Help me please"
              </Text>
            </VStack>
          </Box>
        </Box>
      </Flex>
    </Box>
  );
}

export default AskQuestionPage;
