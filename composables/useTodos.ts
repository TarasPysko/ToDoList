import type { Todo, TodoStatusFilter, TodoUserIdFilter } from '~/types/api'
import { TODOS_PAGE_SIZE, TODOS_URL } from '~/constants/api'
import { debounce } from '~/utils/debounce'

export function useTodos() {
  const { isFavorite } = useFavorites()

  const todos = useState<Todo[]>('todos', () => [])
  const isLoading = useState('todos-loading', () => false)
  const error = useState<string | null>('todos-error', () => null)

  const statusFilter = useState<TodoStatusFilter>('todo-status-filter', () => 'all')
  const userIdFilter = useState<TodoUserIdFilter>('todo-user-filter', () => 'all')
  const searchInput = ref('')
  const debouncedSearch = ref('')
  const visibleCount = ref(TODOS_PAGE_SIZE)

  const applyDebouncedSearch = debounce((value: string) => {
    debouncedSearch.value = value
  }, 300)

  watch(searchInput, (value) => {
    applyDebouncedSearch(value)
  })

  watch([statusFilter, userIdFilter, debouncedSearch], () => {
    visibleCount.value = TODOS_PAGE_SIZE
  })

  async function fetchTodos() {
    isLoading.value = true
    error.value = null

    try {
      todos.value = await $fetch<Todo[]>(TODOS_URL)
    } catch {
      error.value = 'Failed to load todos'
    } finally {
      isLoading.value = false
    }
  }

  const uniqueUserIds = computed(() =>
    [...new Set(todos.value.map((todo) => todo.userId))].sort((a, b) => a - b),
  )

  const filteredTodos = computed(() => {
    const query = debouncedSearch.value.trim().toLowerCase()

    return todos.value.filter((todo) => {
      if (statusFilter.value === 'completed' && !todo.completed) return false
      if (statusFilter.value === 'uncompleted' && todo.completed) return false
      if (statusFilter.value === 'favorites' && !isFavorite(todo.id)) return false

      if (userIdFilter.value !== 'all' && todo.userId !== userIdFilter.value) {
        return false
      }

      if (query && !todo.title.toLowerCase().includes(query)) {
        return false
      }

      return true
    })
  })

  const displayedTodos = computed(() =>
    filteredTodos.value.slice(0, visibleCount.value),
  )

  const hasMore = computed(() => visibleCount.value < filteredTodos.value.length)

  function loadMore() {
    if (!hasMore.value) return
    visibleCount.value += TODOS_PAGE_SIZE
  }

  async function createTodo(userId: number, title: string): Promise<Todo> {
    const created = await $fetch<Todo>(TODOS_URL, {
      method: 'POST',
      body: {
        userId,
        title: title.trim(),
        completed: false,
      },
    })

    todos.value = [created, ...todos.value]
    return created
  }

  return {
    todos: readonly(todos),
    isLoading: readonly(isLoading),
    error: readonly(error),
    statusFilter,
    userIdFilter,
    searchInput,
    uniqueUserIds,
    filteredTodos,
    displayedTodos,
    hasMore,
    fetchTodos,
    loadMore,
    createTodo,
  }
}
