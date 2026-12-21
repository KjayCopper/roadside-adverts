<script setup>
/**
 * PageHero — the consistent header band for every inner page.
 */
import HexagonField from './HexagonField.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <section class="relative overflow-hidden border-b border-gray-200">
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div
        class="absolute -top-32 left-1/4 h-[24rem] w-[24rem] animate-blob rounded-full bg-electric-600/20 blur-[120px]"
      />
      <div
        class="absolute -top-20 right-0 h-[22rem] w-[22rem] animate-blob-slow rounded-full bg-magenta-600/20 blur-[120px]"
      />
      <HexagonField
        class="-z-10"
        :count="48"
        :seed="77123"
        mask="linear-gradient(to bottom, #000, transparent)"
      />
    </div>

    <div class="wrap py-12 lg:py-16">
      <p
        v-if="eyebrow"
        class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
      >
        <span class="h-px w-6 cta-gradient" />
        {{ eyebrow }}
      </p>

      <h1 class="max-w-4xl text-3xl sm:text-4xl lg:text-5xl">{{ title }}</h1>

      <p v-if="description" class="mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
        {{ description }}
      </p>

      <div v-if="$slots.default" class="mt-7">
        <slot />
      </div>
    </div>
  </section>
</template>
