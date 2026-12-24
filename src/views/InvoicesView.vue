<script setup>
import AppIcon from '@/components/AppIcon.vue'
</script>

<template>
  <section class="wrap py-14 lg:py-20">
    <div class="mx-auto max-w-3xl">
      <p
        class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
      >
        <span class="h-px w-6 cta-gradient" />
        Invoices
      </p>
      <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
        Your <span class="text-gradient">invoices.</span>
      </h1>

      <div class="card mt-8 flex flex-col items-start p-6 sm:p-8">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
          <AppIcon name="ticket" :size="20" />
        </span>
        <h2 class="mt-4 font-display text-lg font-black tracking-tight text-gray-900">
          Coming soon.
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-gray-500">
          This page will show your invoices. It is a placeholder for now.
        </p>
      </div>

      <div class="mt-8">
        <RouterLink
          to="/account"
          class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
        >
          Back to your account
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
