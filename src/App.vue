<script setup>
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-gray-900"
    >
      Skip to content
    </a>

    <AppHeader />

    <main id="main" class="flex-1">
      <RouterView />
    </main>

    <AppFooter />
  </div>
</template>
