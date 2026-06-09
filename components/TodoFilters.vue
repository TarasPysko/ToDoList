<script setup lang="ts">
import type { TodoStatusFilter, TodoUserIdFilter } from '~/types/api'

const statusFilter = defineModel<TodoStatusFilter>('statusFilter', { required: true })
const userIdFilter = defineModel<TodoUserIdFilter>('userIdFilter', { required: true })
const searchInput = defineModel<string>('searchInput', { required: true })

defineProps<{
  userIds: number[]
}>()

const selectClass =
  'bg-[#FFFFFF] rounded-[5px] w-full font-roboto text-[15px] text-[#353535] h-[41px] px-[10px] border-0 outline-none'
</script>

<template>
  <section class="bg-[#A5A5A5] rounded-[5px] p-5 mb-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
        <label class="font-roboto text-[#5F5F5F] text-[14px] block mb-2">Status</label>
        <select v-model="statusFilter" :class="selectClass">
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="uncompleted">Uncompleted</option>
          <option value="favorites">Favorites</option>
        </select>
      </div>

      <div>
        <label class="font-roboto text-[#5F5F5F] text-[14px] block mb-2">User ID</label>
        <select
          :value="userIdFilter === 'all' ? 'all' : String(userIdFilter)"
          :class="selectClass"
          @change="
            userIdFilter =
              ($event.target as HTMLSelectElement).value === 'all'
                ? 'all'
                : Number(($event.target as HTMLSelectElement).value)
          "
        >
          <option value="all">All Users</option>
          <option v-for="id in userIds" :key="id" :value="String(id)">
            {{ id }}
          </option>
        </select>
      </div>

      <div>
        <label class="font-roboto text-[#5F5F5F] text-[14px] block mb-2">Search by title</label>
        <input
          v-model="searchInput"
          type="text"
          placeholder="Search..."
          class="bg-[#FFFFFF] rounded-[5px] w-full font-roboto text-[15px] text-[#353535] h-[41px] px-[10px] border-0 outline-none"
        />
      </div>
    </div>
  </section>
</template>
