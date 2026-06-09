<script setup lang="ts">
import type { User } from '~/types/api'

defineProps<{
  user: User
}>()

const emit = defineEmits<{
  logout: []
}>()
</script>

<template>
  <section
    class="bg-[#C3C3C3] rounded-[5px] overflow-hidden mb-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4"
  >
    <div class="p-5 md:p-6">
      <h1 class="font-roboto text-[#353535] text-[22px] font-[500] mb-4">
        {{ user.name }}
      </h1>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 font-roboto text-[#5F5F5F] text-[14px]">
        <p><span class="text-[#353535]">Username:</span> {{ user.username }}</p>
        <p><span class="text-[#353535]">Email:</span> {{ user.email }}</p>
        <p><span class="text-[#353535]">Phone:</span> {{ user.phone }}</p>
        <p><span class="text-[#353535]">Website:</span> {{ user.website }}</p>
        <p class="sm:col-span-2">
          <span class="text-[#353535]">Address:</span>
          {{ user.address.street }}, {{ user.address.suite }}, {{ user.address.city }}
          {{ user.address.zipcode }}
        </p>
        <p class="sm:col-span-2">
          <span class="text-[#353535]">Company:</span> {{ user.company.name }}
        </p>
      </div>
    </div>

    <div class="flex items-start justify-end p-5 md:p-6 md:pt-6">
      <button
        type="button"
        class="bg-[#8b2e2e] h-[41px] px-6 rounded-[5px] font-roboto text-[#FFFFFF] text-[14px]"
        @click="emit('logout')"
      >
        Logout
      </button>
    </div>
  </section>
</template>
