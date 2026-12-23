<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { signIn } from '@/services/auth'

const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const remember = ref(false)
const showPassword = ref(false)
const pending = ref(false)
const error = ref('')

const canSubmit = computed(() => Boolean(email.value.trim() && password.value) && !pending.value)

function redirectTarget() {
  const target = typeof route.query.redirect === 'string' ? route.query.redirect : ''
  return target.startsWith('/') && !target.startsWith('//') ? target : '/account'
}

async function handleSubmit() {
  error.value = ''
  const address = email.value.trim()
  if (!address) {
    error.value = 'Enter your email address.'
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
    error.value = 'Enter a valid email address.'
    return
  }
  if (!password.value) {
    error.value = 'Enter your password.'
    return
  }

  pending.value = true
  try {
    await signIn({ email: address, password: password.value, remember: remember.value })
    await router.push(redirectTarget())
  } catch (err) {
    error.value = err?.message || 'Unable to sign in right now.'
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
          Your account
        </p>
        <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
          Welcome <span class="text-gradient">back.</span>
        </h1>
        <p class="mt-3 text-sm text-gray-500 sm:text-base">Log in to manage your campaigns.</p>
      </div>

      <form
        class="ring-gradient mt-8 rounded-3xl bg-ink-800/95 p-6 shadow-2xl sm:p-8"
        @submit.prevent="handleSubmit"
      >
        <div class="space-y-5">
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
                autocomplete="current-password"
                placeholder="Your password"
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
          </div>

          <label class="flex cursor-pointer items-center gap-2.5 text-sm text-gray-500">
            <input
              v-model="remember"
              type="checkbox"
              class="h-4 w-4 rounded border-gray-200 accent-electric-500"
            />
            Remember me on this device
          </label>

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
            <template v-if="pending">Signing in...</template>
            <template v-else>
              Log in
              <AppIcon name="arrow-right" :size="16" />
            </template>
          </button>
        </div>
      </form>

      <p class="mt-6 text-center text-sm text-gray-500">
        New to Roadside Adverts?
        <RouterLink to="/register" class="font-semibold text-electric-300 hover:text-gray-900">
          Create an account
        </RouterLink>
      </p>
    </div>
  </section>
</template>
