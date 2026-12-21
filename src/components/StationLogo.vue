<script setup>
/**
 * StationLogo — the supplied Roadside Radio logo lockup from /public/Logos.
 * `size` controls the rendered height; the width follows the image ratio.
 */
defineProps({
  size: { type: Number, default: 40 },
  alt: { type: String, default: 'Roadside Radio' },
})
</script>

<template>
  <img
    src="/assets/images/Logos/Logo.png"
    :alt="alt"
    :style="{ height: `${size}px` }"
    class="block h-auto w-auto max-w-full shrink-0 drop-shadow-[0_4px_16px_rgba(244,63,94,0.35)]"
  />
</template>
