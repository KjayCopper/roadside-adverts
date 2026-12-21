<script setup>
/**
 * SectionHeading — consistent eyebrow + title + optional link row.
 */
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  linkLabel: { type: String, default: '' },
  linkTo: { type: [String, Object], default: null },
})
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
    <div class="max-w-2xl">
      <p
        v-if="eyebrow"
        class="mb-2 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
      >
        <span class="h-px w-6 cta-gradient" />
        {{ eyebrow }}
      </p>
      <h2 class="text-2xl sm:text-3xl lg:text-4xl">
        <slot name="title">{{ title }}</slot>
      </h2>
      <p v-if="description" class="mt-3 text-sm leading-relaxed text-gray-500 sm:text-base">
        {{ description }}
      </p>
    </div>

    <RouterLink
      v-if="linkTo && linkLabel"
      :to="linkTo"
      class="group inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition hover:text-gray-900"
    >
      {{ linkLabel }}
      <AppIcon
        name="arrow-right"
        :size="16"
        class="transition-transform group-hover:translate-x-0.5"
      />
    </RouterLink>
  </div>
</template>
