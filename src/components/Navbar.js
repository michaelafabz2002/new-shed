import { Box, Flex, Heading, Text, HStack, Button } from '@chakra-ui/react'
import { CalendarIcon, AddIcon } from '@chakra-ui/icons'

const Navbar = ({ onAddClick }) => {
  return (
    <Box bg="blue.600" color="white" py={4} boxShadow="md">
      <Box maxW="container.xl" mx="auto" px={4}>
        <Flex justify="space-between" align="center">
          <HStack spacing={3}>
            <CalendarIcon boxSize={6} />
            <Heading size="lg">Task Scheduler</Heading>
          </HStack>
          <HStack spacing={4}>
            <Text fontSize="sm" display={{ base: 'none', md: 'block' }}>
              Calendar View
            </Text>
            {onAddClick && (
              <Button
                leftIcon={<AddIcon />}
                colorScheme="whiteAlpha"
                size="sm"
                onClick={onAddClick}
              >
                Quick Add
              </Button>
            )}
          </HStack>
        </Flex>
      </Box>
    </Box>
  )
}

export default Navbar
