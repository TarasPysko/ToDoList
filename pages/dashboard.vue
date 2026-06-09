<script setup lang="ts">
definePageMeta({
  middleware: 'auth',
})

const { user, logout } = useAuth()
const { isFavorite, toggleFavorite, hydrateFromStorage } = useFavorites()
const {
  isLoading,
  error,
  statusFilter,
  userIdFilter,
  searchInput,
  uniqueUserIds,
  filteredTodos,
  displayedTodos,
  hasMore,
  fetchTodos,
  loadMore,
} = useTodos()

onMounted(() => {
  hydrateFromStorage()
  fetchTodos()
})

async function handleLogout() {
  logout()
  await navigateTo('/')
}
</script>

<template>
  <div v-if="user" class="min-h-screen py-8 px-4">
    <div class="max-w-5xl mx-auto">
      <UserCard :user="user" @logout="handleLogout" />

      <TodoFilters
        v-model:status-filter="statusFilter"
        v-model:user-id-filter="userIdFilter"
        v-model:search-input="searchInput"
        :user-ids="uniqueUserIds"
      />

      <TodoCreateForm />

      <p v-if="error" class="font-roboto text-[#8b2e2e] text-[14px] mb-4 text-center">
        {{ error }}
      </p>

      <TodoList
        :todos="displayedTodos"
        :is-loading="isLoading"
        :has-more="hasMore"
        :total-count="filteredTodos.length"
        :is-favorite="isFavorite"
        @load-more="loadMore"
        @toggle-favorite="toggleFavorite"
      />
    </div>
  </div>
</template>
