<script setup lang="ts">
const { createTodo } = useTodos()

const userId = ref('')
const title = ref('')
const isSubmitting = ref(false)
const formError = ref('')

async function onAdd() {
  formError.value = ''

  const parsedUserId = Number(userId.value)
  if (!parsedUserId || !title.value.trim()) {
    formError.value = 'User ID and Title are required'
    return
  }

  isSubmitting.value = true

  try {
    await createTodo(parsedUserId, title.value)
    userId.value = ''
    title.value = ''
  } catch {
    formError.value = 'Failed to create todo'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="bg-[#C3C3C3] rounded-[5px] p-5 mb-6">
    <h2 class="font-roboto text-[#353535] text-[18px] font-[500] mb-4">Create todo</h2>

    <div class="flex flex-col sm:flex-row gap-3">
      <input
        v-model="userId"
        type="number"
        min="1"
        placeholder="User ID"
        class="bg-[#FFFFFF] rounded-[5px] flex-1 font-roboto text-[15px] text-[#353535] h-[41px] px-[10px] border-0 outline-none"
      />
      <input
        v-model="title"
        type="text"
        placeholder="Title"
        class="bg-[#FFFFFF] rounded-[5px] flex-[2] font-roboto text-[15px] text-[#353535] h-[41px] px-[10px] border-0 outline-none"
      />
      <button
        type="button"
        class="bg-[#519945] h-[41px] px-8 rounded-[5px] font-roboto text-[#FFFFFF] text-[14px] disabled:opacity-60 shrink-0"
        :disabled="isSubmitting"
        @click="onAdd"
      >
        Add
      </button>
    </div>

    <p v-if="formError" class="font-roboto text-[#8b2e2e] text-[13px] mt-3">
      {{ formError }}
    </p>
  </section>
</template>
