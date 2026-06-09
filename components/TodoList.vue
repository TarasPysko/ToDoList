<script setup lang="ts">
import type { Todo } from '~/types/api'

defineProps<{
  todos: Todo[]
  isLoading: boolean
  hasMore: boolean
  totalCount: number
  isFavorite: (todoId: number) => boolean
}>()

const emit = defineEmits<{
  loadMore: []
  toggleFavorite: [todoId: number]
}>()
</script>

<template>
  <section class="bg-[#A5A5A5] rounded-[5px] overflow-hidden">
    <div class="bg-[#919191] py-3 px-5 flex items-center justify-between">
      <p class="font-roboto text-[#FFFFFF] text-[15px]">Todo list</p>
      <p class="font-roboto text-[#E8E8E8] text-[13px]">{{ totalCount }} items</p>
    </div>

    <div v-if="isLoading" class="p-8 text-center font-roboto text-[#5F5F5F] text-[14px]">
      Loading...
    </div>

    <ul v-else-if="todos.length" class="divide-y divide-[#B8B8B8]">
      <li
        v-for="todo in todos"
        :key="todo.id"
        class="flex items-start gap-3 p-4 hover:bg-[#9A9A9A]/30 transition-colors"
      >
        <button
          type="button"
          class="shrink-0 mt-0.5 text-[20px] leading-none"
          :class="isFavorite(todo.id) ? 'text-[#E8B923]' : 'text-[#7A7A7A]'"
          :aria-label="isFavorite(todo.id) ? 'Remove from favorites' : 'Add to favorites'"
          @click="emit('toggleFavorite', todo.id)"
        >
          ★
        </button>

        <div class="flex-1 min-w-0">
          <p
            class="font-roboto text-[15px] break-words"
            :class="todo.completed ? 'text-[#6B6B6B] line-through' : 'text-[#353535]'"
          >
            {{ todo.title }}
          </p>
          <p class="font-roboto text-[#5F5F5F] text-[12px] mt-1">
            ID: {{ todo.id }} · User: {{ todo.userId }}
          </p>
        </div>

        <span
          class="shrink-0 font-roboto text-[12px] px-2 py-1 rounded-[4px]"
          :class="
            todo.completed
              ? 'bg-[#519945]/20 text-[#2d5a28]'
              : 'bg-[#FFFFFF]/60 text-[#5F5F5F]'
          "
        >
          {{ todo.completed ? 'Done' : 'Pending' }}
        </span>
      </li>
    </ul>

    <p v-else class="p-8 text-center font-roboto text-[#5F5F5F] text-[14px]">
      No todos found
    </p>

    <div v-if="hasMore" class="p-4 flex justify-center border-t border-[#B8B8B8]">
      <button
        type="button"
        class="bg-[#519945] h-[41px] px-8 rounded-[5px] font-roboto text-[#FFFFFF] text-[14px]"
        @click="emit('loadMore')"
      >
        Load more
      </button>
    </div>
  </section>
</template>
