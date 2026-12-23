<script setup>
/**
 * AppIcon — one inline-SVG icon set for the whole site.
 * Stroke icons inherit `currentColor`; brand glyphs are filled.
 *
 * Brand icons come from Font Awesome Free (@fortawesome/free-brands-svg-icons,
 * CC BY 4.0 — credited in the footer). TruckersMP and HaulMP are not in
 * Font Awesome, so those two names render their official favicon artwork
 * (hosted in public/assets/images/Icons/, sourced from truckersmp.com and
 * haulmp.com) as images instead — see imageIcons below.
 */
import { computed } from 'vue'

import {
  faDiscord,
  faFacebookF,
  faInstagram,
  faSteam,
  faTiktok,
  faTwitch,
  faWhatsapp,
  faXTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 1.75 },
})

/* Stroke-based, 24x24 grid */
const strokeIcons = {
  menu: ['M3 6h18', 'M3 12h18', 'M3 18h18'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  search: ['M10.5 18a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15Z', 'M16 16l4.5 4.5'],
  'chevron-down': ['M6 9.5l6 6 6-6'],
  'chevron-up': ['M6 14.5l6-6 6 6'],
  'chevron-right': ['M9.5 6l6 6-6 6'],
  'chevron-left': ['M14.5 6l-6 6 6 6'],
  'arrow-right': ['M4 12h15', 'M13 6l6 6-6 6'],
  'arrow-up': ['M12 19.5V5', 'M6 11l6-6 6 6'],
  'arrow-down': ['M12 4.5V19', 'M18 13l-6 6-6-6'],
  minus: ['M5 12h14'],
  plus: ['M12 5v14', 'M5 12h14'],
  check: ['M5 12.5l4.5 4.5L19 7'],
  'external-link': [
    'M14 4.5h5.5V10',
    'M19.5 4.5 11 13',
    'M18 14v4.5a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1H10',
  ],
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 7.5V12l3 1.8'],
  pin: [
    'M12 17v5',
    'M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76Z',
  ],
  calendar: [
    'M7 3v3.5',
    'M17 3v3.5',
    'M3.5 9h17',
    'M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5Z',
  ],
  users: [
    'M15.5 20v-1.6a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4V20',
    'M9.5 10.8a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2Z',
    'M17 10.8a3.2 3.2 0 1 0 0-6.4',
    'M21 20v-1.6a4 4 0 0 0-3-3.86',
  ],
  heart: [
    'M12 20.2S4.5 15.6 4.5 10.3A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.9c0 5.3-7.5 9.9-7.5 9.9Z',
  ],
  share: ['M12 15.5V4', 'M8 7.8 12 3.8l4 4', 'M5 13v6.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V13'],
  alert: [
    'M12 9v4.5',
    'M12 17h.01',
    'M10.3 4.1 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.1a2 2 0 0 0-3.4 0Z',
  ],
  info: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 11v5.5', 'M12 7.6h.01'],
  mail: [
    'M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5Z',
    'M3.5 7l8.5 6 8.5-6',
  ],
  lock: [
    'M7 10.5h10a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 17 19.5H7A1.5 1.5 0 0 1 5.5 18v-6A1.5 1.5 0 0 1 7 10.5Z',
    'M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5',
    'M12 14.5v2',
  ],
  eye: [
    'M2.8 12S6 5.8 12 5.8 21.2 12 21.2 12 18 18.2 12 18.2 2.8 12 2.8 12Z',
    'M12 14.8a2.8 2.8 0 1 0 0-5.6 2.8 2.8 0 0 0 0 5.6Z',
  ],
  'eye-off': [
    'M4 4l16 16',
    'M10.6 5.9A9.7 9.7 0 0 1 12 5.8c6 0 9.2 6.2 9.2 6.2a16.4 16.4 0 0 1-3.1 4',
    'M6.4 7.5A16.2 16.2 0 0 0 2.8 12S6 18.2 12 18.2a9.6 9.6 0 0 0 3.5-.7',
    'M9.9 9.9a2.9 2.9 0 0 0 4.2 4.2',
  ],
  phone: [
    'M6.4 3.5h3l1.4 3.8-2 1.4a12.5 12.5 0 0 0 6 6l1.4-2 3.8 1.4v3a2 2 0 0 1-2 2A16.6 16.6 0 0 1 4.4 5.5a2 2 0 0 1 2-2Z',
  ],
  'map-pin': [
    'M12 21.2s7-5.7 7-11.2a7 7 0 1 0-14 0c0 5.5 7 11.2 7 11.2Z',
    'M12 12.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z',
  ],
  'message-circle': [
    'M20.5 11.8a8.3 8.3 0 0 1-8.3 8.3 8.7 8.7 0 0 1-3.8-.9L3.8 20.5l1.3-4.4a8.3 8.3 0 1 1 15.4-4.3Z',
  ],
  volume: ['M11 5.5 6.6 9.2H3.2v5.6h3.4L11 18.5V5.5Z', 'M15.4 8.8a4.6 4.6 0 0 1 0 6.4', 'M18.2 6a8.4 8.4 0 0 1 0 12'],
  'volume-low': ['M11 5.5 6.6 9.2H3.2v5.6h3.4L11 18.5V5.5Z', 'M15.4 8.8a4.6 4.6 0 0 1 0 6.4'],
  'volume-x': ['M11 5.5 6.6 9.2H3.2v5.6h3.4L11 18.5V5.5Z', 'M16.2 9.8l5 4.4', 'M21.2 9.8l-5 4.4'],
  headphones: [
    'M4 14.5v-2.2a8 8 0 0 1 16 0v2.2',
    'M4 14.5h2.2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5Z',
    'M20 14.5h-2.2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1H19a1 1 0 0 0 1-1v-5Z',
  ],
  radio: [
    'M12 15.6a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2Z',
    'M6.8 19.6a7.2 7.2 0 0 1 0-15.2',
    'M17.2 4.4a7.2 7.2 0 0 1 0 15.2',
    'M9.4 17.2a4.2 4.2 0 0 1 0-10.4',
    'M14.6 6.8a4.2 4.2 0 0 1 0 10.4',
  ],
  'radio-tower': [
    'M12 9.2a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Z',
    'M8.4 21 12 8.8 15.6 21',
    'M4.8 8.2a10.2 10.2 0 0 1 14.4 0',
    'M7.4 11.4a6.5 6.5 0 0 1 9.2 0',
  ],
  globe: [
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
    'M3.3 9.2h17.4',
    'M3.3 14.8h17.4',
    'M12 3a14.5 14.5 0 0 1 0 18',
    'M12 3a14.5 14.5 0 0 0 0 18',
  ],
  smartphone: [
    'M8 3h8a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 16 21H8a1.5 1.5 0 0 1-1.5-1.5v-15A1.5 1.5 0 0 1 8 3Z',
    'M10.8 18h2.4',
  ],
  speaker: [
    'M6.5 3h11A1.5 1.5 0 0 1 19 4.5v15A1.5 1.5 0 0 1 17.5 21h-11A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3Z',
    'M12 15a3.1 3.1 0 1 0 0-6.2A3.1 3.1 0 0 0 12 15Z',
    'M12 7.6h.01',
  ],
  music: [
    'M9 18.5V6l10-2.2v12.5',
    'M6.4 21.2a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z',
    'M16.4 18.8a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z',
  ],
  disc: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', 'M12 14.4a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z'],
  'list-music': [
    'M3.5 6h11',
    'M3.5 12h11',
    'M3.5 18h7',
    'M18.5 16.5V8.2l3 1',
    'M17 20.4a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8Z',
  ],
  signal: ['M4 20h.01', 'M8.6 20v-4.2', 'M13.2 20v-8.4', 'M17.8 20V7.6', 'M22 20V3.5'],
  microphone: [
    'M12 15a3.6 3.6 0 0 0 3.6-3.6V6.4a3.6 3.6 0 0 0-7.2 0v5A3.6 3.6 0 0 0 12 15Z',
    'M5.8 11.4a6.2 6.2 0 0 0 12.4 0',
    'M12 17.6V21',
  ],
  newspaper: [
    'M4.5 5h12A1.5 1.5 0 0 1 18 6.5V19H6a1.5 1.5 0 0 1-1.5-1.5V5Z',
    'M18 9.5h1.5A1.5 1.5 0 0 1 21 11v6.5a1.5 1.5 0 0 1-1.5 1.5H18',
    'M7.5 9h7',
    'M7.5 12.5h7',
    'M7.5 16h4',
  ],
  ticket: [
    'M3.5 8.5A2 2 0 0 1 5.5 6.5h13a2 2 0 0 1 2 2v1.7a2 2 0 0 0 0 3.6v1.7a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.7a2 2 0 0 0 0-3.6V8.5Z',
    'M13.5 6.5v11',
  ],
  gift: [
    'M4 11.2h16v7.8A1.5 1.5 0 0 1 18.5 20.5h-13A1.5 1.5 0 0 1 4 19V11.2Z',
    'M3 7.6h18v3.6H3z',
    'M12 7.6v12.9',
    'M12 7.6S10.6 3 8.2 3a2.2 2.2 0 0 0 0 4.4H12Z',
    'M12 7.6S13.4 3 15.8 3a2.2 2.2 0 0 1 0 4.4H12Z',
  ],
  shield: [
    'M12 21s7-3.6 7-9.2V6l-7-3-7 3v5.8c0 5.6 7 9.2 7 9.2Z',
    'M9.2 11.8l2.1 2.1 3.8-4',
  ],
  wifi: ['M2.8 9.2a13.5 13.5 0 0 1 18.4 0', 'M6.2 12.6a9 9 0 0 1 11.6 0', 'M9.5 16a4.2 4.2 0 0 1 5 0', 'M12 19.6h.01'],
  infinity: [
    'M6.5 8.6c-1.9 0-3.5 1.5-3.5 3.4s1.6 3.4 3.5 3.4c3.6 0 7.4-6.8 11-6.8 1.9 0 3.5 1.5 3.5 3.4s-1.6 3.4-3.5 3.4c-3.6 0-7.4-6.8-11-6.8Z',
  ],
  download: ['M12 4v11.5', 'M8 11.8l4 4 4-4', 'M4.5 20.5h15'],
  upload: ['M12 16.5V5', 'M8 8.8l4-4 4 4', 'M5 15.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-3.5'],
  image: [
    'M4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11A1.5 1.5 0 0 1 4.5 5Z',
    'M3.5 16.2l4.8-4.8 3.7 3.7 2.5-2.5 5.5 5.5',
    'M9 10.6a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z',
  ],
  sparkle: [
    'M12 3.5l1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9z',
    'M18.6 15.4l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z',
  ],
  loader: [
    'M12 3.5v3',
    'M12 17.5v3',
    'M5.9 5.9 8 8',
    'M16 16l2.1 2.1',
    'M3.5 12h3',
    'M17.5 12h3',
    'M5.9 18.1 8 16',
    'M16 8l2.1-2.1',
  ],
}

/* Filled media glyphs (UI controls stay hand-drawn; brands come from Font Awesome) */
const fillIcons = {
  play: ['M8.2 5.3v13.4a1.1 1.1 0 0 0 1.68.94l10.8-6.7a1.1 1.1 0 0 0 0-1.88L9.88 4.36A1.1 1.1 0 0 0 8.2 5.3Z'],
  pause: ['M7 4.5h3.4v15H7z', 'M13.6 4.5H17v15h-3.4z'],
  stop: ['M6.5 6.5h11v11h-11z'],
}

/* Font Awesome brand icons (Free set). Keys keep the site's existing
 * icon names ('x', 'facebook', …) working everywhere they are used. */
const faIcons = {
  facebook: faFacebookF,
  instagram: faInstagram,
  x: faXTwitter,
  youtube: faYoutube,
  tiktok: faTiktok,
  whatsapp: faWhatsapp,
  steam: faSteam,
  discord: faDiscord,
  twitch: faTwitch,
}

/* Official favicon artwork for communities Font Awesome does not cover,
 * cleaned up to 64px PNGs and hosted locally. Rendered as <img> (these are
 * fixed-colour logos, so currentColor does not apply). */
const imageIcons = {
  truckersmp: '/assets/images/Icons/truckersmp.png',
  haulmp: '/assets/images/Icons/haulmp.png',
}

const imageIcon = computed(() => imageIcons[props.name] ?? null)
const faDef = computed(() => faIcons[props.name]?.icon ?? null)
const faViewBox = computed(() => (faDef.value ? `0 0 ${faDef.value[0]} ${faDef.value[1]}` : '0 0 24 24'))
const isFill = computed(() => Boolean(faDef.value) || props.name in fillIcons)
const paths = computed(() =>
  faDef.value ? [faDef.value[4]] : (fillIcons[props.name] ?? strokeIcons[props.name] ?? []),
)
const isSpinner = computed(() => props.name === 'loader')
</script>

<template>
  <img
    v-if="imageIcon"
    :src="imageIcon"
    :width="size"
    :height="size"
    alt=""
    aria-hidden="true"
    class="object-contain"
  />
  <svg
    v-else
    :width="size"
    :height="size"
    :viewBox="faViewBox"
    :fill="isFill ? 'currentColor' : 'none'"
    :stroke="isFill ? 'none' : 'currentColor'"
    :stroke-width="isFill ? 0 : strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    :class="isSpinner && 'animate-spin-slow'"
    aria-hidden="true"
    focusable="false"
  >
    <path v-for="(d, i) in paths" :key="i" :d="d" />
  </svg>
</template>
