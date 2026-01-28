import React from 'react';
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Button,
  Avatar,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  MenuDivider,
  Badge,
  useColorMode,
  useColorModeValue,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverBody,
  PopoverFooter,
  VStack,
  Text,
  Heading,
  useBreakpointValue,
} from '@chakra-ui/react';
import {
  FiSearch,
  FiSun,
  FiMoon,
  FiBell,
  FiMenu,
  FiUser,
  FiSettings,
  FiLogOut,
  FiBookmark,
  FiMessageSquare,
  FiThumbsUp,
  FiCheckCircle,
  FiAward,
} from 'react-icons/fi';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleSidebar, setSearchFocused } from '../store/slices/uiSlice';
import { setSearchQuery } from '../store/slices/questionsSlice';
import {
  selectAllNotifications,
  selectUnreadCount,
  markAsRead,
  markAllAsRead,
} from '../store/slices/notificationsSlice';
import { selectCurrentUser, logout } from '../store/slices/authSlice';

const NotificationIcon = ({ type }) => {
  switch (type) {
    case 'answer':
      return <FiMessageSquare color="#38B2AC" />;
    case 'vote':
      return <FiThumbsUp color="#48BB78" />;
    case 'accept':
      return <FiCheckCircle color="#38A169" />;
    case 'comment':
      return <FiMessageSquare color="#4299E1" />;
    case 'badge':
      return <FiAward color="#D69E2E" />;
    default:
      return <FiBell />;
  }
};

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { colorMode, toggleColorMode } = useColorMode();
  const currentUser = useSelector(selectCurrentUser);
  const notifications = useSelector(selectAllNotifications);
  const unreadCount = useSelector(selectUnreadCount);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const isMobile = useBreakpointValue({ base: true, md: false });

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const handleNotificationClick = (notification) => {
    dispatch(markAsRead(notification.id));
    if (notification.questionId) {
      navigate(`/questions/${notification.questionId}`);
    }
  };

  return (
    <Box
      as="nav"
      position="fixed"
      top={0}
      left={0}
      right={0}
      h="60px"
      bg={bgColor}
      borderBottom="1px"
      borderColor={borderColor}
      zIndex={1000}
      px={4}
    >
      <Flex h="full" align="center" justify="space-between">
        {/* Left Section */}
        <HStack spacing={4}>
          <IconButton
            icon={<FiMenu />}
            variant="ghost"
            aria-label="Toggle sidebar"
            onClick={() => dispatch(toggleSidebar())}
          />
          <Heading
            as={Link}
            to="/"
            size="md"
            color="teal.500"
            fontWeight="bold"
            display={{ base: 'none', sm: 'block' }}
            _hover={{ textDecoration: 'none', color: 'teal.600' }}
          >
            DevForums
          </Heading>
        </HStack>

        {/* Center - Search */}
        <InputGroup maxW={{ base: '200px', md: '400px', lg: '500px' }} mx={4}>
          <InputLeftElement pointerEvents="none">
            <FiSearch color="gray.400" />
          </InputLeftElement>
          <Input
            placeholder="Search questions..."
            onChange={handleSearch}
            onFocus={() => dispatch(setSearchFocused(true))}
            onBlur={() => dispatch(setSearchFocused(false))}
            bg={useColorModeValue('gray.100', 'gray.700')}
            border="none"
            _focus={{
              bg: useColorModeValue('white', 'gray.600'),
              boxShadow: 'outline',
            }}
          />
        </InputGroup>

        {/* Right Section */}
        <HStack spacing={{ base: 1, md: 3 }}>
          {/* Theme Toggle */}
          <IconButton
            icon={colorMode === 'light' ? <FiMoon /> : <FiSun />}
            variant="ghost"
            aria-label="Toggle theme"
            onClick={toggleColorMode}
          />

          {/* Notifications */}
          <Popover placement="bottom-end">
            <PopoverTrigger>
              <Box position="relative">
                <IconButton
                  icon={<FiBell />}
                  variant="ghost"
                  aria-label="Notifications"
                />
                {unreadCount > 0 && (
                  <Badge
                    position="absolute"
                    top={0}
                    right={0}
                    colorScheme="red"
                    borderRadius="full"
                    fontSize="xs"
                    minW="18px"
                    h="18px"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    {unreadCount}
                  </Badge>
                )}
              </Box>
            </PopoverTrigger>
            <PopoverContent w="350px">
              <PopoverHeader fontWeight="bold" borderBottomWidth="1px">
                <Flex justify="space-between" align="center">
                  <Text>Notifications</Text>
                  {unreadCount > 0 && (
                    <Button
                      size="xs"
                      variant="ghost"
                      colorScheme="teal"
                      onClick={() => dispatch(markAllAsRead())}
                    >
                      Mark all read
                    </Button>
                  )}
                </Flex>
              </PopoverHeader>
              <PopoverBody maxH="400px" overflowY="auto" p={0}>
                {notifications.length === 0 ? (
                  <Text p={4} color="gray.500" textAlign="center">
                    No notifications
                  </Text>
                ) : (
                  <VStack spacing={0} align="stretch">
                    {notifications.slice(0, 10).map((notification) => (
                      <Box
                        key={notification.id}
                        p={3}
                        cursor="pointer"
                        bg={notification.read ? 'transparent' : useColorModeValue('teal.50', 'teal.900')}
                        _hover={{ bg: useColorModeValue('gray.100', 'gray.700') }}
                        onClick={() => handleNotificationClick(notification)}
                        borderBottomWidth="1px"
                      >
                        <HStack spacing={3} align="start">
                          <Box mt={1}>
                            <NotificationIcon type={notification.type} />
                          </Box>
                          <Box flex={1}>
                            <Text fontSize="sm" noOfLines={2}>
                              {notification.message}
                            </Text>
                            <Text fontSize="xs" color="gray.500" mt={1}>
                              {new Date(notification.createdAt).toLocaleDateString()}
                            </Text>
                          </Box>
                          {!notification.read && (
                            <Badge colorScheme="teal" size="sm">
                              New
                            </Badge>
                          )}
                        </HStack>
                      </Box>
                    ))}
                  </VStack>
                )}
              </PopoverBody>
              <PopoverFooter borderTopWidth="1px">
                <Button size="sm" variant="ghost" w="full">
                  View all notifications
                </Button>
              </PopoverFooter>
            </PopoverContent>
          </Popover>

          {/* Ask Question Button */}
          {!isMobile && (
            <Button
              colorScheme="teal"
              size="sm"
              onClick={() => navigate('/ask')}
            >
              Ask Question
            </Button>
          )}

          {/* User Menu */}
          <Menu>
            <MenuButton>
              <HStack spacing={2} cursor="pointer">
                <Avatar
                  size="sm"
                  src={currentUser?.avatar}
                  name={currentUser?.username}
                />
                {!isMobile && (
                  <VStack spacing={0} align="start" display={{ base: 'none', lg: 'flex' }}>
                    <Text fontSize="sm" fontWeight="medium">
                      {currentUser?.username}
                    </Text>
                    <Text fontSize="xs" color="gray.500">
                      {currentUser?.reputation?.toLocaleString()} rep
                    </Text>
                  </VStack>
                )}
              </HStack>
            </MenuButton>
            <MenuList>
              <MenuItem icon={<FiUser />} onClick={() => navigate('/profile')}>
                Profile
              </MenuItem>
              <MenuItem icon={<FiBookmark />} onClick={() => navigate('/saved')}>
                Saved Questions
              </MenuItem>
              <MenuItem icon={<FiSettings />}>
                Settings
              </MenuItem>
              <MenuDivider />
              <MenuItem
                icon={<FiLogOut />}
                onClick={() => dispatch(logout())}
                color="red.500"
              >
                Logout
              </MenuItem>
            </MenuList>
          </Menu>
        </HStack>
      </Flex>
    </Box>
  );
}

export default Navbar;
