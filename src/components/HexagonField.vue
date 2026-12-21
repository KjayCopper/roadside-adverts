<script setup>
/**
 * HexagonField — deterministic scattered hexagon decoration.
 * A fixed seed keeps the "random" layout stable across renders and visits.
 */
import { computed } from 'vue'

const props = defineProps({
  count: { type: Number, default: 96 },
  seed: { type: Number, default: 20261119 },
  mask: {
    type: String,
    default: 'radial-gradient(75% 65% at 50% 40%, #000, transparent)',
  },
})

function makeHexagons(count, seed) {
  let state = seed
  const rand = () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
  const tones = ['#ffffff', '#ffcc80', '#fda4af', '#f43f5e']
  return Array.from({ length: count }, (_, id) => ({
    id,
    size: Math.round(28 + rand() * 64),
    left: rand() * 100,
    top: rand() * 100,
    rotate: Math.round(rand() * 12) * 30,
    opacity: +(0.05 + rand() * 0.1).toFixed(3),
    color: tones[Math.floor(rand() * tones.length)],
    outline: rand() > 0.45,
  }))
}

const hexagons = computed(() => makeHexagons(props.count, props.seed))

// Smaller screens have far less room, so keep only a subset of the field there.
// Hiding with CSS (rather than JS) means it also reacts instantly on resize.
const mobileCount = computed(() => Math.max(8, Math.round(props.count * 0.4)))
</script>

<template>
  <div
    class="pointer-events-none absolute inset-0 overflow-hidden"
    :style="{ maskImage: mask }"
    aria-hidden="true"
  >
    <svg
      v-for="hex in hexagons"
      :key="hex.id"
      viewBox="0 0 100 100"
      class="absolute"
      :class="hex.id >= mobileCount ? 'hidden lg:block' : ''"
      :style="{
        left: `${hex.left}%`,
        top: `${hex.top}%`,
        width: `${hex.size}px`,
        height: `${hex.size}px`,
        opacity: hex.opacity,
        transform: `translate(-50%, -50%) rotate(${hex.rotate}deg)`,
      }"
    >
      <polygon
        points="50,4 89.8,27 89.8,73 50,96 10.2,73 10.2,27"
        :fill="hex.outline ? 'none' : hex.color"
        :stroke="hex.outline ? hex.color : 'none'"
        stroke-width="2"
      />
    </svg>
  </div>
</template>
