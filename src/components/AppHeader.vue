<script setup>
import { useRouter } from 'vue-router'

import { authUser, signOut } from '@/services/auth'
import StationLogo from './StationLogo.vue'

const router = useRouter()

async function handleSignOut() {
  try {
    await signOut()
  } finally {
    await router.push('/')
  }
}
</script>

<template>
  <header class="relative z-50">
    <div class="border-b border-gray-200 bg-white">
      <div class="wrap flex h-[var(--header-h)] items-center justify-between gap-4 lg:h-[var(--header-h-lg)]">
        <RouterLink to="/" class="flex shrink-0 items-center gap-3" aria-label="Roadside Adverts home">
          <StationLogo :size="36" alt="Roadside Radio" />
          <span class="hidden h-6 w-px bg-gray-200 sm:block" aria-hidden="true" />
          <span class="hidden font-display text-sm font-bold tracking-wide text-gray-900 sm:block">
            Adverts
          </span>
        </RouterLink>

        <nav class="flex items-center gap-2 sm:gap-3" aria-label="Account">
          <template v-if="authUser">
            <RouterLink
              to="/account"
              class="inline-flex items-center gap-2 rounded-full cta-gradient px-4 py-2 text-sm font-black text-white transition hover:brightness-110"
            >
              My account
            </RouterLink>
            <button
              type="button"
              class="inline-flex items-center rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:border-gray-300 hover:bg-gray-100"
              @click="handleSignOut"
            >
              Log out
            </button>
          </template>
          <template v-else>
            <RouterLink
              to="/login"
              class="inline-flex items-center rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:border-gray-300 hover:bg-gray-100"
            >
              Log in
            </RouterLink>
            <RouterLink
              to="/register"
              class="inline-flex items-center rounded-full cta-gradient px-4 py-2 text-sm font-black text-white transition hover:brightness-110"
            >
              Get started
            </RouterLink>
          </template>
        </nav>
      </div>
    </div>

    <div
      class="h-0.5 w-full"
      style="background-image: linear-gradient(to right, transparent, #f43f5e 20%, #ffcc80 80%, transparent)"
      aria-hidden="true"
    />
  </header>
</template>
