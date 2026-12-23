<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { site } from '@/config/site'
import { authUser, signOut } from '@/services/auth'

const router = useRouter()
const pending = ref(false)

async function handleSignOut() {
  pending.value = true
  try {
    await signOut()
    await router.push('/')
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="wrap py-14 lg:py-20">
    <div class="mx-auto max-w-2xl">
      <p
        class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
      >
        <span class="h-px w-6 cta-gradient" />
        Your account
      </p>
      <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
        Hello, <span class="text-gradient">{{ authUser?.name || 'there' }}.</span>
      </h1>
      <p class="mt-4 text-sm text-gray-500 sm:text-base">
        You are logged in as <span class="text-gray-900">{{ authUser?.email }}</span>.
      </p>

      <div class="card mt-8 p-6 sm:p-8">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
          <AppIcon name="ticket" :size="20" />
        </span>
        <h2 class="mt-4 font-display text-lg font-black tracking-tight text-gray-900">
          Your account is ready.
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-gray-500">
          Campaign creation is coming next. Soon you can pick your products, see your price and
          submit your advert from this page.
        </p>
        <p class="mt-4 text-sm leading-relaxed text-gray-500">
          Need us to make your audio advert, or have a question?
          <a
            :href="`mailto:${site.contact.email}`"
            class="font-semibold text-electric-300 hover:text-gray-900"
          >
            {{ site.contact.email }}
          </a>
        </p>
      </div>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          :disabled="pending"
          class="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100 disabled:opacity-50"
          @click="handleSignOut"
        >
          Log out
        </button>
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
        >
          Back to the home page
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
