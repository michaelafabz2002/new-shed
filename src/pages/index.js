import { useState } from 'react'
import {
  Box,
  Flex,
  Heading,
  Container,
  Button,
  VStack,
  HStack,
  Text,
  IconButton,
  Badge,
  Input,
  Textarea,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Select,
  Grid,
  GridItem,
  Divider,
} from '@chakra-ui/react'
import { ChevronLeftIcon, ChevronRightIcon, AddIcon } from '@chakra-ui/icons'
import Navbar from '../components/Navbar'

export default function Home() {
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [tasks, setTasks] = useState({})
  const { isOpen, onOpen, onClose } = useDisclosure()
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    time: '09:00',
    priority: 'medium',
  })

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const changeMonth = (direction) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction))
  }

  const formatDateKey = (date) => {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }

  const getTasksForDate = (date) => {
    if (!date) return []
    const key = formatDateKey(date)
    return tasks[key] || []
  }

  const addTask = () => {
    if (!newTask.title) return
    
    const key = formatDateKey(selectedDate)
    const updatedTasks = {
      ...tasks,
      [key]: [...getTasksForDate(selectedDate), {
        id: Date.now(),
        ...newTask,
      }]
    }
    
    setTasks(updatedTasks)
    setNewTask({ title: '', description: '', time: '09:00', priority: 'medium' })
    onClose()
  }

  const deleteTask = (date, taskId) => {
    const key = formatDateKey(date)
    const updatedTasks = {
      ...tasks,
      [key]: getTasksForDate(date).filter(task => task.id !== taskId)
    }
    setTasks(updatedTasks)
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'red'
      case 'medium': return 'yellow'
      case 'low': return 'green'
      default: return 'gray'
    }
  }

  const isToday = (date) => {
    if (!date) return false
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date) => {
    if (!date) return false
    return date.toDateString() === selectedDate.toDateString()
  }

  const days = getDaysInMonth(currentMonth)

  return (
    <Box minH="100vh" bg="gray.50">
      <Navbar onAddClick={onOpen} />

      <Container maxW="container.xl" py={8}>
        <Grid templateColumns="1fr 350px" gap={6}>
          {/* Calendar Section */}
          <Box bg="white" borderRadius="lg" boxShadow="md" p={6}>
            {/* Month Navigation */}
            <Flex justify="space-between" align="center" mb={6}>
              <IconButton
                icon={<ChevronLeftIcon />}
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              />
              <Heading size="md">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </Heading>
              <IconButton
                icon={<ChevronRightIcon />}
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              />
            </Flex>

            {/* Days of Week Header */}
            <Grid templateColumns="repeat(7, 1fr)" gap={2} mb={2}>
              {daysOfWeek.map((day) => (
                <Text key={day} textAlign="center" fontWeight="bold" py={2}>
                  {day}
                </Text>
              ))}
            </Grid>

            {/* Calendar Grid */}
            <Grid templateColumns="repeat(7, 1fr)" gap={2}>
              {days.map((date, index) => (
                <Box
                  key={index}
                  minH="100px"
                  borderWidth={2}
                  borderRadius="md"
                  p={2}
                  bg={isToday(date) ? "blue.50" : isSelected(date) ? "blue.100" : "white"}
                  borderColor={isToday(date) ? "blue.500" : isSelected(date) ? "blue.300" : "gray.200"}
                  cursor="pointer"
                  onClick={() => date && setSelectedDate(date)}
                  _hover={{ borderColor: "blue.400" }}
                >
                  {date && (
                    <>
                      <Text fontWeight={isToday(date) ? "bold" : "normal"} mb={1}>
                        {date.getDate()}
                      </Text>
                      <VStack spacing={1} align="stretch">
                        {getTasksForDate(date).slice(0, 2).map((task) => (
                          <Badge
                            key={task.id}
                            colorScheme={getPriorityColor(task.priority)}
                            fontSize="xs"
                          >
                            {task.title}
                          </Badge>
                        ))}
                        {getTasksForDate(date).length > 2 && (
                          <Text fontSize="xs" color="gray.500">
                            +{getTasksForDate(date).length - 2} more
                          </Text>
                        )}
                      </VStack>
                    </>
                  )}
                </Box>
              ))}
            </Grid>
          </Box>

          {/* Task Panel */}
          <VStack spacing={4} align="stretch">
            {/* Selected Date Info */}
            <Box bg="white" borderRadius="lg" boxShadow="md" p={4}>
              <Heading size="sm" mb={2}>
                {monthNames[selectedDate.getMonth()]} {selectedDate.getDate()}, {selectedDate.getFullYear()}
              </Heading>
              <Divider mb={3} />
              <Button
                leftIcon={<AddIcon />}
                colorScheme="blue"
                width="full"
                onClick={onOpen}
              >
                Add Task
              </Button>
            </Box>

            {/* Tasks List */}
            <Box bg="white" borderRadius="lg" boxShadow="md" p={4} maxH="500px" overflowY="auto">
              <Heading size="sm" mb={3}>Tasks</Heading>
              <VStack spacing={3} align="stretch">
                {getTasksForDate(selectedDate).length === 0 ? (
                  <Text color="gray.500" textAlign="center" py={4}>
                    No tasks for this day
                  </Text>
                ) : (
                  getTasksForDate(selectedDate).map((task) => (
                    <Box
                      key={task.id}
                      p={3}
                      borderWidth={1}
                      borderRadius="md"
                      borderLeftWidth={4}
                      borderLeftColor={`${getPriorityColor(task.priority)}.500`}
                    >
                      <Flex justify="space-between" align="start">
                        <Box flex={1}>
                          <Heading size="xs" mb={1}>
                            {task.title}
                          </Heading>
                          <Text fontSize="sm" color="gray.600" mb={1}>
                            {task.time}
                          </Text>
                          {task.description && (
                            <Text fontSize="xs" color="gray.500">
                              {task.description}
                            </Text>
                          )}
                          <Badge colorScheme={getPriorityColor(task.priority)} size="sm" mt={1}>
                            {task.priority}
                          </Badge>
                        </Box>
                        <Button
                          size="xs"
                          colorScheme="red"
                          variant="ghost"
                          onClick={() => deleteTask(selectedDate, task.id)}
                        >
                          Delete
                        </Button>
                      </Flex>
                    </Box>
                  ))
                )}
              </VStack>
            </Box>
          </VStack>
        </Grid>
      </Container>

      {/* Add Task Modal */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Add New Task</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Box width="full">
                <Text mb={2} fontSize="sm" fontWeight="medium">
                  Task Title
                </Text>
                <Input
                  placeholder="Enter task title"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                />
              </Box>
              <Box width="full">
                <Text mb={2} fontSize="sm" fontWeight="medium">
                  Description
                </Text>
                <Textarea
                  placeholder="Enter task description"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                />
              </Box>
              <Box width="full">
                <Text mb={2} fontSize="sm" fontWeight="medium">
                  Time
                </Text>
                <Input
                  type="time"
                  value={newTask.time}
                  onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
                />
              </Box>
              <Box width="full">
                <Text mb={2} fontSize="sm" fontWeight="medium">
                  Priority
                </Text>
                <Select
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </Select>
              </Box>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onClose}>
              Cancel
            </Button>
            <Button colorScheme="blue" onClick={addTask}>
              Add Task
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  )
}
