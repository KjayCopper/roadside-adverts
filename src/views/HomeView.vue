<script setup>
import AppIcon from '@/components/AppIcon.vue'
import HexagonField from '@/components/HexagonField.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { site } from '@/config/site'

const heroStats = [
  { value: '3', label: 'Ad breaks every hour' },
  { value: '2', label: 'Ways to get seen and heard' },
  { value: '10', label: 'Audio files per campaign' },
]

const tickerItems = [
  'ON AIR',
  'ON SCREEN',
  'EVERY HOUR',
  'FOR BUSINESSES',
  'FOR COMMUNITIES',
  'FOR EVENTS',
  'FOR CREATORS',
]

const usps = [
  {
    icon: 'volume',
    title: 'Every hour. Three times.',
    body: 'Your advert plays at :00, :20 and :40, right next to the music.',
  },
  {
    icon: 'users',
    title: 'Listeners and visitors.',
    body: 'Reach people on air, and everyone who lands on our website.',
  },
  {
    icon: 'shield',
    title: 'You send it. We check it.',
    body: 'Our team reviews every campaign, so the station stays quality.',
  },
  {
    icon: 'sparkle',
    title: 'One campaign. Both products.',
    body: 'Run audio and a banner together. One request, one review, one price.',
  },
]

const products = [
  {
    key: 'audio',
    tag: 'ON AIR',
    icon: 'volume',
    title: 'Audio adverts',
    pitch: 'Be heard. Every hour.',
    body: 'Your advert plays in the station breaks at :00, :20 and :40 past the hour, right next to the music.',
    priceLabel: 'From',
    price: site.pricing.audioFrom,
    points: [
      'Up to 10 audio files for one campaign',
      'You pick the start date, end date and play rate',
      'We check there is room in the schedule',
    ],
    bestFor: 'Businesses, VTCs, convoys, events and creators.',
  },
  {
    key: 'banner',
    tag: 'ON SCREEN',
    icon: 'globe',
    title: 'Website banners',
    pitch: 'Be seen. Every visit.',
    body: 'Your banner shows on the Roadside Radio homepage carousel while your campaign is active.',
    priceLabel: 'From',
    price: site.pricing.bannerFrom,
    points: [
      'Upload a ready-made image and add your link',
      'Shows only while your campaign is active',
      'More than one banner is welcome in a campaign',
    ],
    bestFor: 'Businesses, Discord servers, communities and events.',
  },
]

const steps = [
  {
    icon: 'users',
    title: 'Create an account',
    body: 'Sign up with your contact details. This is where you send campaigns and follow them.',
  },
  {
    icon: 'ticket',
    title: 'Pick your products',
    body: 'Choose audio, a banner or both. Set your dates and play rate, then upload your files.',
  },
  {
    icon: 'shield',
    title: 'We check it',
    body: 'The station team reviews your campaign and files. You see the answer in your account.',
  },
  {
    icon: 'check',
    title: 'Approve and pay',
    body: 'We set the price after approval. You pay, and your campaign is locked in.',
  },
  {
    icon: 'radio-tower',
    title: 'Go live',
    body: 'On your start date your advert goes live. You can watch its status in your account.',
  },
]

const audioSpecs = [
  'MP3, AAC, M4A, WAV, FLAC, OGG or WMA files',
  'Up to 10 files per campaign, each up to 100 MB',
  'Plays at :00, :20 and :40 past the hour',
  'We check schedule space when we approve it',
]

const bannerSpecs = [
  'JPG, PNG, WebP or GIF image, up to 10 MB',
  'Add a link and a short text description',
  'Shows on the Roadside Radio homepage carousel',
  'Send more than one banner for one campaign',
]

const faqs = [
  {
    q: 'Who can advertise?',
    a: 'Anyone with something to say. Local businesses, online communities, TruckersMP and HaulMP groups, Farming Simulator groups, VTCs, Discord servers, streamers and event organisers.',
  },
  {
    q: 'How much does it cost?',
    a: 'Starting prices are shown on this page. The final price depends on your products, dates and play rate. The station confirms the price when it approves your campaign.',
  },
  {
    q: 'Do I need an advert made already?',
    a: 'Yes. For audio, send finished audio files that are ready to play. For banners, send a finished image. The station can tell you what works best before you start.',
  },
  {
    q: 'Can I have audio and a banner in one campaign?',
    a: 'Yes. One campaign can carry audio adverts, website banners or both.',
  },
  {
    q: 'What happens if my campaign is declined?',
    a: 'You can edit the campaign and send it again. The station note tells you why it was declined.',
  },
  {
    q: 'How do I pay?',
    a: 'The station confirms the price after it approves your campaign, then tells you how to pay.',
  },
]

const eqBars = [0.5, 0.9, 0.35, 0.75, 1, 0.6, 0.85, 0.4, 0.7, 0.95, 0.5, 0.8]
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-gray-200">
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -top-48 left-[-6rem] h-[34rem] w-[34rem] animate-blob rounded-full bg-electric-600/35 blur-[130px]" />
        <div class="absolute top-[-4rem] right-[-8rem] h-[30rem] w-[30rem] animate-blob-slow rounded-full bg-magenta-600/30 blur-[130px]" />
        <div class="absolute bottom-[-12rem] left-1/3 h-[26rem] w-[26rem] animate-blob rounded-full bg-live-600/25 blur-[120px]" />
        <HexagonField
          :count="70"
          :seed="71422"
          mask="linear-gradient(to bottom, #000 30%, transparent)"
        />
      </div>

      <div class="wrap pt-12 pb-14 lg:pt-16 lg:pb-20">
        <div class="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span
                class="inline-flex items-center gap-2 rounded-full border border-live-500/40 bg-live-500/10 px-4 py-1.5 text-[11px] font-black tracking-[0.18em] text-live-400 uppercase"
              >
                <span class="live-dot" />
                On air. On screen.
              </span>
              <span class="text-[11px] font-bold tracking-[0.22em] text-gray-400 uppercase">
                Roadside Radio advertising
              </span>
            </div>

            <h1 class="mt-6 text-6xl leading-[0.84] font-black tracking-tighter uppercase sm:text-7xl lg:text-8xl">
              Get heard.<br />
              Get seen.<br />
              <span class="text-gradient">Get results.</span>
            </h1>

            <p class="mt-7 max-w-lg text-base leading-relaxed text-gray-500 sm:text-lg">
              We put your advert on the air and on the screen.
              Businesses, communities, events: Roadside Radio gets you in front of
              listeners and visitors, every hour, every day.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3">
              <a
                :href="`mailto:${site.contact.email}`"
                class="inline-flex items-center gap-2 rounded-full cta-gradient px-8 py-4 font-display text-base font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110"
              >
                <AppIcon name="mail" :size="18" />
                Get started
              </a>
              <a
                href="#products"
                class="inline-flex items-center gap-2 rounded-full border border-gray-300 px-7 py-4 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100"
              >
                See prices
                <AppIcon name="arrow-down" :size="16" class="text-electric-300" />
              </a>
            </div>

            <p class="mt-4 text-xs text-gray-400">
              Online accounts and applications are coming soon. Email us and we will get you started.
            </p>
          </div>

          <!-- Hero visual: tilted offer card, sticker and banner card -->
          <div class="relative mx-auto w-full max-w-md pb-12 lg:pb-10" aria-hidden="true">
            <span
              class="absolute -top-6 -right-2 z-20 inline-flex rotate-12 items-center gap-1.5 rounded-2xl cta-gradient px-4 py-2 font-display text-sm font-black tracking-widest text-white uppercase shadow-[0_12px_30px_-8px_rgba(244,63,94,0.8)] sm:-right-4"
            >
              <span class="live-dot" /> On air
            </span>

            <div class="relative -rotate-2 rounded-3xl ring-gradient bg-ink-800/95 p-6 shadow-2xl sm:p-7">
              <div class="flex items-center justify-between">
                <p class="font-display text-xs font-black tracking-[0.22em] text-gray-400 uppercase">The offer</p>
                <div class="flex h-6 items-end gap-1">
                  <span v-for="i in 4" :key="i" class="w-1 rounded-full cta-gradient" :style="{ height: `${[10, 20, 14, 24][i - 1]}px` }" />
                </div>
              </div>

              <div class="mt-5 divide-y divide-gray-200/60">
                <div class="flex items-center justify-between gap-4 pb-4">
                  <div>
                    <p class="font-display text-[11px] font-black tracking-[0.2em] text-electric-300 uppercase">01</p>
                    <p class="font-display text-xl leading-tight font-black tracking-tight text-gray-900 uppercase">Audio adverts</p>
                  </div>
                  <div class="shrink-0 text-right">
                    <p class="text-[10px] font-bold tracking-widest text-gray-400 uppercase">From</p>
                    <p class="font-display text-3xl leading-none font-black text-gradient">{{ site.pricing.audioFrom }}</p>
                  </div>
                </div>
                <div class="flex items-center justify-between gap-4 pt-4">
                  <div>
                    <p class="font-display text-[11px] font-black tracking-[0.2em] text-magenta-400 uppercase">02</p>
                    <p class="font-display text-xl leading-tight font-black tracking-tight text-gray-900 uppercase">Website banners</p>
                  </div>
                  <div class="shrink-0 text-right">
                    <p class="text-[10px] font-bold tracking-widest text-gray-400 uppercase">From</p>
                    <p class="font-display text-3xl leading-none font-black text-gradient">{{ site.pricing.bannerFrom }}</p>
                  </div>
                </div>
              </div>

              <div class="mt-6 flex h-16 items-end justify-between gap-1.5">
                <span
                  v-for="(h, i) in eqBars"
                  :key="i"
                  class="wave-bar w-full rounded-full cta-gradient"
                  :style="{ height: `${Math.round(h * 56)}px`, animationDelay: `${i * 90}ms` }"
                />
              </div>
            </div>

            <div class="absolute bottom-0 left-0 z-10 w-[72%] rotate-3 rounded-2xl card p-4 shadow-2xl sm:left-2">
              <div class="flex items-center gap-3">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl cta-gradient text-white">
                  <AppIcon name="sparkle" :size="20" />
                </span>
                <div class="min-w-0">
                  <p class="truncate font-display text-xs font-black tracking-widest text-electric-300 uppercase">Homepage banner</p>
                  <p class="truncate font-display text-sm font-bold text-gray-900">Your brand, every visit</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Stat band -->
      <div
        class="relative border-t border-white/10"
        style="background-image: linear-gradient(90deg, #be123c 0%, #e11d48 45%, #f43f5e 75%, #fb923c 100%)"
      >
        <dl class="wrap grid grid-cols-3 divide-x divide-white/20 py-5 text-white">
          <div v-for="stat in heroStats" :key="stat.label" class="px-4 first:pl-0 last:pr-0 sm:px-8">
            <dt class="sr-only">{{ stat.label }}</dt>
            <dd class="font-display text-3xl leading-none font-black sm:text-4xl">{{ stat.value }}</dd>
            <dd class="mt-1.5 text-[11px] leading-snug font-bold tracking-wide text-white/85 uppercase sm:text-xs">
              {{ stat.label }}
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Marquee ticker -->
    <div class="overflow-hidden border-b border-gray-200 bg-ink-800/60 py-3" aria-hidden="true">
      <div class="flex w-max animate-marquee items-center gap-6">
        <template v-for="n in 2" :key="n">
          <template v-for="item in tickerItems" :key="`${n}-${item}`">
            <span class="font-display text-sm font-black tracking-[0.2em] text-gray-500 uppercase">{{ item }}</span>
            <span class="h-1.5 w-1.5 rounded-full cta-gradient" />
          </template>
        </template>
      </div>
    </div>

    <!-- Why us -->
    <section class="wrap py-16 lg:py-24">
      <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase">
            <span class="h-px w-6 cta-gradient" />
            We do this
          </p>
          <h2 class="text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl lg:text-6xl">
            You bring the<br />
            message.<br />
            <span class="text-gradient">We do the rest.</span>
          </h2>
          <p class="mt-5 max-w-md text-sm leading-relaxed text-gray-500 sm:text-base">
            No fuss. No long contracts. You send us your advert, we check it, set the price and put it live.
            This is advertising made simple.
          </p>
        </div>

        <ul class="grid gap-4 sm:grid-cols-2">
          <li
            v-for="(item, i) in usps"
            :key="item.title"
            v-reveal="{ delay: i * 80 }"
            class="card flex flex-col p-6"
          >
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
              <AppIcon :name="item.icon" :size="20" />
            </span>
            <h3 class="mt-4 font-display text-lg font-black tracking-tight text-gray-900">{{ item.title }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-gray-500">{{ item.body }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Two products with pricing -->
    <section id="products" class="border-y border-gray-200 bg-ink-800/30 py-16 lg:py-24">
      <div class="wrap">
        <div class="mx-auto max-w-3xl text-center">
          <p class="mb-3 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase">
            Two products. Zero guesswork.
          </p>
          <h2 class="text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl lg:text-6xl">
            Pick your reach.<br />
            <span class="text-gradient">Get your price.</span>
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Two products. Clear starting prices. Take one, or take both.
          </p>
        </div>

        <div class="mt-12 grid gap-6 lg:grid-cols-2">
          <article
            v-for="(item, i) in products"
            :key="item.key"
            v-reveal="{ delay: i * 120 }"
            class="group relative flex flex-col overflow-hidden rounded-3xl ring-gradient bg-ink-800/85 p-7 transition duration-300 hover:-translate-y-1 sm:p-9"
          >
            <div
              class="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[90px] transition group-hover:scale-110"
              :class="item.key === 'audio' ? 'bg-electric-600/25' : 'bg-magenta-600/20'"
              aria-hidden="true"
            />

            <div class="relative flex items-center justify-between">
              <span class="flex h-14 w-14 items-center justify-center rounded-2xl cta-gradient text-white shadow-lg">
                <AppIcon :name="item.icon" :size="26" />
              </span>
              <span class="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-[11px] font-bold tracking-widest text-electric-300">
                {{ item.tag }}
              </span>
            </div>

            <h3 class="relative mt-6 font-display text-3xl font-black tracking-tight text-gray-900 uppercase sm:text-4xl">
              {{ item.title }}
            </h3>
            <p class="relative mt-1 font-display text-xl font-black tracking-tight text-gradient uppercase">{{ item.pitch }}</p>
            <p class="relative mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">{{ item.body }}</p>

            <!-- Starting price -->
            <div class="relative mt-6 flex items-end gap-3 rounded-2xl border border-gray-200 bg-ink-900/60 px-5 py-4">
              <span class="pb-1.5 text-xs font-bold tracking-widest text-gray-400 uppercase">{{ item.priceLabel }}</span>
              <span class="font-display text-5xl leading-none font-black text-gradient sm:text-6xl">{{ item.price }}</span>
              <span class="pb-1.5 text-xs text-gray-400">starting price</span>
            </div>

            <ul class="relative mt-6 space-y-3">
              <li
                v-for="point in item.points"
                :key="point"
                class="flex items-start gap-3 text-sm text-gray-600"
              >
                <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full cta-gradient text-white">
                  <AppIcon name="check" :size="12" :stroke-width="2.6" />
                </span>
                {{ point }}
              </li>
            </ul>

            <p class="relative mt-7 border-t border-gray-200 pt-5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              {{ item.bestFor }}
            </p>
          </article>
        </div>

        <p class="mt-5 text-center text-xs text-gray-400">
          Starting prices are still being confirmed. Email us for a quote and we will sort you out.
        </p>

        <!-- Both together -->
        <div
          v-reveal
          class="relative mt-8 overflow-hidden rounded-3xl border border-electric-500/30 bg-gradient-to-r from-electric-600/20 via-ink-800 to-magenta-600/15 p-7 sm:p-9"
        >
          <div class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div class="max-w-2xl">
              <p class="text-xs font-black tracking-widest text-magenta-400 uppercase">Want both?</p>
              <h3 class="mt-2 font-display text-2xl font-black tracking-tight text-gray-900 uppercase sm:text-4xl">
                We will sort you a deal.
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
                Use audio and a banner in one campaign. Tell listeners on air, and show visitors on the site. One request, one review, one price.
              </p>
            </div>
            <a
              :href="`mailto:${site.contact.email}`"
              class="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:bg-gray-100"
            >
              <AppIcon name="mail" :size="17" class="text-electric-300" />
              Ask for a quote
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Steps -->
    <section class="wrap py-16 lg:py-24">
      <SectionHeading
        eyebrow="The process"
        title="From idea to on air in 5 steps"
        description="You can see where your campaign is at every stage."
      />

      <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <li
          v-for="(step, i) in steps"
          :key="step.title"
          v-reveal="{ delay: i * 80 }"
          class="card flex h-full flex-col p-6"
        >
          <div class="flex items-center justify-between">
            <span class="font-display text-4xl font-black text-gradient">{{ i + 1 }}</span>
            <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
              <AppIcon :name="step.icon" :size="19" />
            </span>
          </div>
          <h3 class="mt-4 font-display text-base font-black tracking-tight text-gray-900">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-gray-500">{{ step.body }}</p>
        </li>
      </ol>
    </section>

    <!-- What you need -->
    <section class="wrap pb-16 lg:pb-24">
      <SectionHeading
        eyebrow="What you need"
        title="The files and details"
        description="Have these ready before you send a campaign."
      />

      <div class="mt-10 grid gap-5 lg:grid-cols-2">
        <div v-reveal class="card p-7">
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
              <AppIcon name="headphones" :size="20" />
            </span>
            <h3 class="font-display text-xl font-bold text-gray-900">Audio advert files</h3>
          </div>
          <ul class="mt-5 space-y-3">
            <li v-for="item in audioSpecs" :key="item" class="flex items-start gap-2.5 text-sm text-gray-500">
              <AppIcon name="check" :size="16" class="mt-0.5 shrink-0 text-electric-400" />
              {{ item }}
            </li>
          </ul>
        </div>

        <div v-reveal="{ delay: 100 }" class="card p-7">
          <div class="flex items-center gap-3">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-magenta-400">
              <AppIcon name="newspaper" :size="20" />
            </span>
            <h3 class="font-display text-xl font-bold text-gray-900">Website banner files</h3>
          </div>
          <ul class="mt-5 space-y-3">
            <li v-for="item in bannerSpecs" :key="item" class="flex items-start gap-2.5 text-sm text-gray-500">
              <AppIcon name="check" :size="16" class="mt-0.5 shrink-0 text-magenta-400" />
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="wrap pb-16 lg:pb-24">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="Questions"
          title="Advert FAQ"
          description="The things people ask us most often."
        />

        <ul class="divide-y divide-gray-200">
          <li v-for="faq in faqs" :key="faq.q">
            <details class="group py-5">
              <summary class="flex cursor-pointer list-none items-center justify-between gap-4">
                <span class="font-display text-base font-bold text-gray-900">{{ faq.q }}</span>
                <AppIcon
                  name="chevron-down"
                  :size="18"
                  class="shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                />
              </summary>
              <p class="mt-3 max-w-2xl text-sm leading-relaxed text-gray-500">{{ faq.a }}</p>
            </details>
          </li>
        </ul>
      </div>
    </section>

    <!-- Final call to action -->
    <section class="wrap">
      <div class="relative overflow-hidden rounded-4xl p-10 text-center sm:p-16" style="background-image: linear-gradient(135deg, #be123c 0%, #e11d48 35%, #f43f5e 60%, #fb923c 100%)">
        <HexagonField
          :count="36"
          :seed="4477"
          mask="linear-gradient(to bottom, #000, transparent)"
        />
        <div class="relative">
          <p class="text-xs font-bold tracking-[0.2em] text-white/80 uppercase">Ready when you are</p>
          <h2 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black tracking-tight text-white uppercase sm:text-6xl">
            Ready to get noticed?
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-sm text-white/85 sm:text-base">
            Tell us what you want to promote. We will pick the right products, give you a price and get you on air.
          </p>
          <a
            :href="`mailto:${site.contact.email}`"
            class="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-display text-base font-black tracking-wide text-gray-900 uppercase shadow-xl transition hover:bg-gray-100"
          >
            <AppIcon name="mail" :size="18" />
            {{ site.contact.email }}
          </a>
          <p class="mt-5 text-xs text-white/75">Online accounts and applications are coming soon.</p>
        </div>
      </div>
    </section>
  </div>
</template>
