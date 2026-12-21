<script setup>
import { site } from '@/config/site'
import AppIcon from './AppIcon.vue'
import StationLogo from './StationLogo.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-24 border-t border-gray-200 bg-white/70">
    <div class="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr]">
      <div>
        <StationLogo :size="42" alt="Roadside Radio" />
        <p class="mt-5 max-w-sm text-sm leading-relaxed text-gray-500">
          {{ site.name }} is the customer side of {{ site.stationName }} advertising. Create an
          account, send us your campaign and follow it from request to on air.
        </p>
      </div>

      <div>
        <h2 class="font-display text-sm font-bold tracking-wide text-gray-900 uppercase">Get in touch</h2>
        <ul class="mt-4 space-y-3 text-sm">
          <li class="flex items-start gap-2.5 text-gray-500">
            <AppIcon name="mail" :size="16" class="mt-0.5 shrink-0 text-electric-400" />
            <a :href="`mailto:${site.contact.email}`" class="transition hover:text-electric-300">
              {{ site.contact.email }}
            </a>
          </li>
          <li class="flex items-start gap-2.5 text-gray-500">
            <AppIcon name="radio" :size="16" class="mt-0.5 shrink-0 text-electric-400" />
            <a :href="site.stationUrl" class="transition hover:text-electric-300">
              {{ site.stationName }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="border-t border-gray-200">
      <div class="wrap flex flex-col gap-2 py-6 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ site.stationName }}. All rights reserved.</p>
        <p>{{ site.name }} is part of {{ site.stationName }}.</p>
      </div>
    </div>
  </footer>
</template>
