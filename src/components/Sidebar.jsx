import React from 'react';
import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  Divider,
  Badge,
  useColorModeValue,
  Tooltip,
  Drawer,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  DrawerBody,
  useBreakpointValue,
} from '@chakra-ui/react';
import {
  FiHome,
  FiHelpCircle,
  FiTag,
  FiUsers,
  FiBookmark,
  FiTrendingUp,
  FiStar,
  FiAward,
} from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectSidebarOpen, setMobileMenuOpen, selectMobileMenuOpen } from '../store/slices/uiSlice';
import { selectPopularTags } from '../store/slices/tagsSlice';
import { selectTopUsers } from '../store/slices/usersSlice';

const NavItem = ({ icon, label, path, badge, isCollapsed, isActive }) => {
  const navigate = useNavigate();
  const activeBg = useColorModeValue('teal.50', 'teal.900');
  const activeColor = useColorModeValue('teal.600', 'teal.200');
  const hoverBg = useColorModeValue('gray.100', 'gray.700');

  return (
    <Tooltip label={isCollapsed ? label : ''} placement="right" hasArrow>
      <HStack
        w="full"
        px={3}
        py={2}
        cursor="pointer"
        borderRadius="md"
        bg={isActive ? activeBg : 'transparent'}
        color={isActive ? activeColor : 'inherit'}
        fontWeight={isActive ? 'semibold' : 'normal'}
        _hover={{ bg: isActive ? activeBg : hoverBg }}
        onClick={() => navigate(path)}
        justify={isCollapsed ? 'center' : 'flex-start'}
      >
        <Icon as={icon} boxSize={5} />
        {!isCollapsed && (
          <>
            <Text flex={1}>{label}</Text>
            {badge && (
              <Badge colorScheme="teal" borderRadius="full">
                {badge}
              </Badge>
            )}
          </>
        )}
      </HStack>
    </Tooltip>
  );
};

const SidebarContent = ({ isCollapsed = false }) => {
  const location = useLocation();
  const popularTags = useSelector(selectPopularTags);
  const topUsers = useSelector(selectTopUsers);

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const sectionColor = useColorModeValue('gray.500', 'gray.400');

  const navItems = [
    { icon: FiHome, label: 'Home', path: '/' },
    { icon: FiHelpCircle, label: 'Questions', path: '/questions' },
    { icon: FiTag, label: 'Tags', path: '/tags' },
    { icon: FiUsers, label: 'Users', path: '/users' },
    { icon: FiBookmark, label: 'Saved', path: '/saved' },
  ];

  return (
    <VStack
      h="full"
      w="full"
      py={4}
      spacing={4}
      align="stretch"
      bg={bgColor}
      overflowY="auto"
    >
      {/* Main Navigation */}
      <VStack spacing={1} align="stretch" px={2}>
        {navItems.map((item) => (
          <NavItem
            key={item.path}
            {...item}
            isCollapsed={isCollapsed}
            isActive={
              location.pathname === item.path ||
              (item.path === '/questions' && location.pathname.startsWith('/questions/'))
            }
          />
        ))}
      </VStack>

      {!isCollapsed && (
        <>
          <Divider />

          {/* Popular Tags Section */}
          <Box px={4}>
            <HStack mb={2}>
              <Icon as={FiTrendingUp} color={sectionColor} />
              <Text fontSize="xs" fontWeight="bold" color={sectionColor} textTransform="uppercase">
                Popular Tags
              </Text>
            </HStack>
            <VStack spacing={1} align="stretch">
              {popularTags.slice(0, 5).map((tag) => (
                <HStack
                  key={tag.name}
                  justify="space-between"
                  px={2}
                  py={1}
                  borderRadius="md"
                  cursor="pointer"
                  _hover={{ bg: useColorModeValue('gray.100', 'gray.700') }}
                >
                  <Badge colorScheme="gray" variant="subtle">
                    {tag.name}
                  </Badge>
                  <Text fontSize="xs" color="gray.500">
                    {tag.count > 1000000
                      ? `${(tag.count / 1000000).toFixed(1)}M`
                      : tag.count > 1000
                      ? `${(tag.count / 1000).toFixed(0)}K`
                      : tag.count}
                  </Text>
                </HStack>
              ))}
            </VStack>
          </Box>

          <Divider />

          {/* Top Contributors Section */}
          <Box px={4}>
            <HStack mb={2}>
              <Icon as={FiAward} color={sectionColor} />
              <Text fontSize="xs" fontWeight="bold" color={sectionColor} textTransform="uppercase">
                Top Contributors
              </Text>
            </HStack>
            <VStack spacing={2} align="stretch">
              {topUsers.slice(0, 3).map((user, index) => (
                <HStack
                  key={user.id}
                  px={2}
                  py={1}
                  borderRadius="md"
                  cursor="pointer"
                  _hover={{ bg: useColorModeValue('gray.100', 'gray.700') }}
                >
                  <HStack spacing={2} flex={1}>
                    <Text fontSize="sm" fontWeight="bold" color={
                      index === 0 ? 'yellow.500' : index === 1 ? 'gray.400' : 'orange.400'
                    }>
                      #{index + 1}
                    </Text>
                    <Text fontSize="sm" noOfLines={1}>
                      {user.username}
                    </Text>
                  </HStack>
                  <HStack spacing={1}>
                    <Icon as={FiStar} color="yellow.400" boxSize={3} />
                    <Text fontSize="xs" color="gray.500">
                      {user.reputation > 1000
                        ? `${(user.reputation / 1000).toFixed(1)}K`
                        : user.reputation}
                    </Text>
                  </HStack>
                </HStack>
              ))}
            </VStack>
          </Box>
        </>
      )}
    </VStack>
  );
};

function Sidebar() {
  const dispatch = useDispatch();
  const sidebarOpen = useSelector(selectSidebarOpen);
  const mobileMenuOpen = useSelector(selectMobileMenuOpen);
  const isMobile = useBreakpointValue({ base: true, md: false });

  const bgColor = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Mobile drawer
  if (isMobile) {
    return (
      <Drawer
        isOpen={mobileMenuOpen}
        placement="left"
        onClose={() => dispatch(setMobileMenuOpen(false))}
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody p={0} mt={10}>
            <SidebarContent />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    );
  }

  // Desktop sidebar
  return (
    <Box
      as="aside"
      position="fixed"
      left={0}
      top="60px"
      h="calc(100vh - 60px)"
      w={sidebarOpen ? '240px' : '70px'}
      bg={bgColor}
      borderRight="1px"
      borderColor={borderColor}
      transition="width 0.3s ease"
      zIndex={999}
      display={{ base: 'none', md: 'block' }}
    >
      <SidebarContent isCollapsed={!sidebarOpen} />
    </Box>
  );
}

export default Sidebar;
