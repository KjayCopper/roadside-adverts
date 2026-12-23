<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { signUp } from '@/services/auth'

const router = useRouter()

const name = ref('')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const pending = ref(false)
const error = ref('')

const canSubmit = computed(
  () => Boolean(name.value.trim() && email.value.trim() && password.value) && !pending.value,
)

async function handleSubmit() {
  error.value = ''
  const fullName = name.value.trim()
  const address = email.value.trim()

  if (!fullName) {
    error.value = 'Enter your name.'
    return
  }
  if (!address) {
    error.value = 'Enter your email address.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
    error.value = 'Enter a valid email address.'
    return
  }
  if (password.value.length < 8) {
    error.value = 'Your password must be at least 8 characters.'
    return
  }

  pending.value = true
  try {
    await signUp({ name: fullName, email: address, password: password.value })
    await router.push('/account')
  } catch (err) {
    error.value = err?.message || 'Unable to create your account right now.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="wrap py-14 lg:py-20">
    <div class="mx-auto max-w-md">
      <div class="text-center">
        <p
          class="mb-3 flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
        >
          <span class="h-px w-6 cta-gradient" />
          Get started
        </p>
        <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
          Create your <span class="text-gradient">account.</span>
        </h1>
        <p class="mt-3 text-sm text-gray-500 sm:text-base">
          Pick your products, see your price and submit your advert.
        </p>
      </div>

      <form
        class="ring-gradient mt-8 rounded-3xl bg-ink-800/95 p-6 shadow-2xl sm:p-8"
        @submit.prevent="handleSubmit"
      >
        <div class="space-y-5">
          <div>
            <label
              for="name"
              class="mb-1.5 block text-xs font-bold tracking-wide text-gray-400 uppercase"
            >
              Your name
            </label>
            <div class="relative">
              <AppIcon
                name="users"
                :size="18"
                class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              />
              <input
                id="name"
                v-model="name"
                type="text"
                autocomplete="name"
                placeholder="Your name"
                class="w-full rounded-xl border border-gray-200 bg-ink-900 py-3 pr-4 pl-11 text-sm text-gray-900 placeholder:text-gray-400 focus:border-electric-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              for="email"
              class="mb-1.5 block text-xs font-bold tracking-wide text-gray-400 uppercase"
            >
              Email address
            </label>
            <div class="relative">
              <AppIcon
                name="mail"
                :size="18"
                class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              />
              <input
                id="email"
                v-model="email"
                type="email"
                inputmode="email"
                autocomplete="email"
                placeholder="you@example.com"
                class="w-full rounded-xl border border-gray-200 bg-ink-900 py-3 pr-4 pl-11 text-sm text-gray-900 placeholder:text-gray-400 focus:border-electric-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              for="password"
              class="mb-1.5 block text-xs font-bold tracking-wide text-gray-400 uppercase"
            >
              Password
            </label>
            <div class="relative">
              <AppIcon
                name="lock"
                :size="18"
                class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
              />
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                autocomplete="new-password"
                placeholder="At least 8 characters"
                class="w-full rounded-xl border border-gray-200 bg-ink-900 py-3 pr-12 pl-11 text-sm text-gray-900 placeholder:text-gray-400 focus:border-electric-400 focus:outline-none"
              />
              <button
                type="button"
                class="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
                @click="showPassword = !showPassword"
              >
                <AppIcon :name="showPassword ? 'eye-off' : 'eye'" :size="18" />
              </button>
            </div>
            <p class="mt-1.5 text-xs text-gray-400">Use at least 8 characters.</p>
          </div>

          <p
            v-if="error"
            role="alert"
            class="rounded-xl border border-live-500/40 bg-live-500/10 px-4 py-3 text-sm text-live-400"
          >
            {{ error }}
          </p>

          <button
            type="submit"
            :disabled="!canSubmit"
            class="inline-flex w-full items-center justify-center gap-2 rounded-full cta-gradient px-6 py-4 font-display text-sm font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <AppIcon v-if="pending" name="loader" :size="18" />
            <template v-if="pending">Creating account...</template>
            <template v-else>
              Create account
              <AppIcon name="arrow-right" :size="16" />
            </template>
          </button>
        </div>
      </form>

      <p class="mt-6 text-center text-sm text-gray-500">
        Already have an account?
        <RouterLink to="/login" class="font-semibold text-electric-300 hover:text-gray-900">
          Log in
        </RouterLink>
      </p>
    </div>
  </section>
</template>
