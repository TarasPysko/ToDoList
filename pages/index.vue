<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

definePageMeta({
  middleware: 'guest',
})

const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Username is required')
    .regex(/^[a-zA-Z]+$/, 'Only letters are allowed'),
  phone: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^[\d\s\-+().x]+$/i, 'Only numbers and phone symbols are allowed'),
})

const { handleSubmit, defineField, errors, isSubmitting } = useForm({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: {
    username: '',
    phone: '',
  },
})

const [username, usernameAttrs] = defineField('username')
const [phone, phoneAttrs] = defineField('phone')

const { login } = useAuth()
const loginError = ref(false)

function onUsernameInput(event: Event) {
  const target = event.target as HTMLInputElement
  username.value = target.value.replace(/[^a-zA-Z]/g, '')
}

function onPhoneInput(event: Event) {
  const target = event.target as HTMLInputElement
  phone.value = target.value.replace(/[^\d\s\-+().x]/gi, '')
}

const onSubmit = handleSubmit(async (values) => {
  loginError.value = false

  try {
    const success = await login(values.username, values.phone)

    if (success) {
      await navigateTo('/dashboard')
      return
    }

    loginError.value = true
  } catch {
    loginError.value = true
  }
})
</script>

<template>
  <main
    class="absolute left-[50%] top-[50%] transform -translate-x-1/2 -translate-y-1/2 max-w-[447px] w-full rounded-[5px] overflow-hidden bg-[#C3C3C3]"
  >
    <div class="bg-[#A5A5A5] py-[14px] flex items-center justify-center">
      <p class="font-roboto text-[#5F5F5F] font-[400]">Login</p>
    </div>

    <form class="px-[25px] py-[15px] pb-[30px]" @submit.prevent="onSubmit">
      <div>
        <p class="font-roboto text-[#5F5F5F] font-[400] text-[15px] -tracking-[0.5px]">
          Username
        </p>
        <input
          v-bind="usernameAttrs"
          :value="username"
          class="bg-[#FFFFFF] rounded-[5px] w-full text-roboto text-[17px] text-[#353535] h-[41px] p-[10px] placeholder-[#353535] mt-[12px]"
          type="text"
          placeholder="Username"
          autocomplete="username"
          @input="onUsernameInput"
        />
        <p v-if="errors.username" class="font-roboto text-[#8b2e2e] text-[13px] mt-[6px]">
          {{ errors.username }}
        </p>

        <p
          class="font-roboto text-[#5F5F5F] font-[400] text-[15px] -tracking-[0.5px] mt-[20px]"
        >
          Phone Number
        </p>
        <input
          v-bind="phoneAttrs"
          :value="phone"
          class="bg-[#FFFFFF] rounded-[5px] w-full text-roboto text-[17px] text-[#353535] h-[41px] p-[10px] placeholder-[#353535] mt-[12px]"
          type="text"
          inputmode="tel"
          placeholder="Phone Number"
          autocomplete="tel"
          @input="onPhoneInput"
        />
        <p v-if="errors.phone" class="font-roboto text-[#8b2e2e] text-[13px] mt-[6px]">
          {{ errors.phone }}
        </p>

        <p v-if="loginError" class="font-roboto text-[#8b2e2e] text-[14px] mt-[12px] text-center">
          login error
        </p>

        <button
          type="submit"
          class="bg-[#519945] h-[41px] rounded-[5px] w-full flex items-center justify-center mt-[25px] disabled:opacity-60"
          :disabled="isSubmitting"
        >
          <p class="font-roboto text-[#FFFFFF] font-[400]">Login</p>
        </button>
      </div>
    </form>
  </main>
</template>