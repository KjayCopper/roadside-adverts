<script setup>
import AppIcon from '@/components/AppIcon.vue'
import HexagonField from '@/components/HexagonField.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { site } from '@/config/site'

const heroStats = [
  { value: '3', label: 'Ad breaks every hour' },
  { value: '2', label: 'Ways to share your community' },
  { value: '10', label: 'Audio files per campaign' },
]

const communities = ['TruckersMP', 'HaulMP', 'Farming Simulator', 'VTCs', 'Convoys', 'Discord servers', 'Streamers']

const products = [
  {
    key: 'audio',
    tag: 'ON AIR',
    icon: 'volume',
    title: 'Audio adverts',
    pitch: 'A voice for your community.',
    body: 'Your advert plays in the station breaks at :00, :20 and :40 past the hour. It sits right next to the music, every single hour.',
    points: [
      'Up to 10 audio files for one campaign',
      'You pick the start date, end date and play rate',
      'The station checks there is room in the schedule',
    ],
    bestFor: 'For VTCs, convoys, events, servers and creators.',
  },
  {
    key: 'banner',
    tag: 'ON SCREEN',
    icon: 'globe',
    title: 'Website banners',
    pitch: 'Your community on the front page.',
    body: 'Your banner shows on the Roadside Radio homepage carousel. Every visitor sees it while your campaign is active.',
    points: [
      'Upload a ready-made image and add your link',
      'Shows only while your campaign is active',
      'More than one banner is welcome in a campaign',
    ],
    bestFor: 'For Discord servers, VTCs, events and websites.',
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
    q: 'Who is this for?',
    a: 'Communities like TruckersMP, HaulMP and Farming Simulator, plus VTCs, convoys, Discord servers, streamers and event organisers. If you have a community to share, this is for you.',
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
    q: 'Can the station pause my campaign?',
    a: 'Yes. A manager can suspend a campaign. It stops playing and showing until the station turns it back on.',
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
        <div class="absolute -top-40 -left-20 h-[28rem] w-[28rem] animate-blob rounded-full bg-electric-600/30 blur-[120px]" />
        <div class="absolute -top-24 right-[-6rem] h-[26rem] w-[26rem] animate-blob-slow rounded-full bg-magenta-600/25 blur-[120px]" />
        <div class="absolute bottom-[-10rem] left-1/3 h-[22rem] w-[22rem] animate-blob rounded-full bg-live-600/20 blur-[120px]" />
        <HexagonField
          :count="56"
          :seed="90210"
          mask="linear-gradient(to bottom, #000 20%, transparent)"
        />
      </div>

      <div class="wrap grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <span
            class="inline-flex items-center gap-2 rounded-full border border-live-500/40 bg-live-500/10 px-4 py-1.5 text-xs font-bold tracking-[0.18em] text-live-400 uppercase"
          >
            <span class="live-dot" />
            Made for online communities
          </span>

          <h1 class="mt-6 text-4xl leading-[0.95] font-black sm:text-6xl lg:text-7xl">
            Put your<br />
            community<br />
            <span class="text-gradient">on the air.</span>
          </h1>

          <p class="mt-6 max-w-xl text-base leading-relaxed text-gray-500 sm:text-lg">
            Roadside Radio is built for TruckersMP, HaulMP, Farming Simulator and online
            communities. Share your VTC, convoy, server or event with our listeners.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              :href="`mailto:${site.contact.email}`"
              class="inline-flex items-center gap-2 rounded-full cta-gradient px-7 py-3.5 font-display text-base font-bold text-white shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110"
            >
              <AppIcon name="mail" :size="18" />
              Share your community
            </a>
            <a
              href="#products"
              class="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3.5 font-display text-sm font-bold text-gray-900 transition hover:border-electric-400 hover:bg-gray-100"
            >
              See the two products
              <AppIcon name="arrow-down" :size="16" class="text-electric-300" />
            </a>
          </div>

          <p class="mt-4 text-xs text-gray-400">
            Online accounts and applications are coming soon. Email us and we will help you get started.
          </p>

          <dl class="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-gray-200 pt-6">
            <div v-for="stat in heroStats" :key="stat.label">
              <dt class="sr-only">{{ stat.label }}</dt>
              <dd class="font-display text-3xl font-black text-gradient">{{ stat.value }}</dd>
              <dd class="mt-1 text-xs leading-snug text-gray-400">{{ stat.label }}</dd>
            </div>
          </dl>
        </div>

        <!-- Hero visual: on air card + banner card -->
        <div class="relative mx-auto w-full max-w-md" aria-hidden="true">
          <div class="relative rounded-3xl ring-gradient bg-ink-800/90 p-6 shadow-2xl">
            <div class="flex items-center justify-between">
              <span class="inline-flex items-center gap-2 rounded-full bg-live-500/15 px-3 py-1 text-[11px] font-bold tracking-widest text-live-400">
                <span class="live-dot" /> ON AIR
              </span>
              <span class="text-xs font-bold tracking-widest text-gray-400">:20 BREAK</span>
            </div>

            <div class="mt-6 flex h-24 items-end justify-between gap-1.5">
              <span
                v-for="(h, i) in eqBars"
                :key="i"
                class="wave-bar w-full rounded-full cta-gradient"
                :style="{ height: `${Math.round(h * 80)}px`, animationDelay: `${i * 90}ms` }"
              />
            </div>

            <p class="mt-5 font-display text-lg font-bold text-gray-900">Your community here.</p>
            <p class="mt-1 text-xs text-gray-400">Next to the music, every hour.</p>
          </div>

          <div class="relative z-10 -mt-4 ml-auto w-[88%] rounded-2xl card p-5 shadow-2xl">
            <p class="text-[11px] font-bold tracking-widest text-electric-300 uppercase">Homepage banner</p>
            <div class="mt-3 flex items-center gap-3">
              <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl cta-gradient text-white">
                <AppIcon name="sparkle" :size="22" />
              </span>
              <div class="min-w-0">
                <p class="truncate font-display text-sm font-bold text-gray-900">Your community, front and centre</p>
                <p class="truncate text-xs text-gray-400">Seen by every visitor to the site</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Built for communities strip -->
    <section class="border-b border-gray-200 bg-ink-800/40 py-6">
      <div class="wrap flex flex-col gap-4 sm:flex-row sm:items-center">
        <p class="shrink-0 text-xs font-bold tracking-[0.18em] text-gray-400 uppercase">Built for</p>
        <ul class="flex flex-wrap gap-2">
          <li
            v-for="name in communities"
            :key="name"
            class="rounded-full border border-gray-200 bg-ink-800/70 px-4 py-1.5 text-sm font-semibold text-gray-600"
          >
            {{ name }}
          </li>
        </ul>
      </div>
    </section>

    <!-- Two products -->
    <section id="products" class="wrap py-16 lg:py-24">
      <div class="mx-auto max-w-3xl text-center">
        <p class="mb-3 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase">
          Two products. Zero guesswork.
        </p>
        <h2 class="text-3xl sm:text-4xl lg:text-5xl">
          Share your community<br class="hidden sm:block" />
          <span class="text-gradient">in two simple ways.</span>
        </h2>
        <p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
          Pick audio adverts, website banners, or take both for your community.
        </p>
      </div>

      <div class="mt-12 grid gap-6 lg:grid-cols-2">
        <article
          v-for="(item, i) in products"
          :key="item.key"
          v-reveal="{ delay: i * 120 }"
          class="group relative flex flex-col overflow-hidden rounded-3xl ring-gradient bg-ink-800/80 p-7 transition duration-300 hover:-translate-y-1 sm:p-9"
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

          <h3 class="relative mt-6 font-display text-3xl font-black text-gray-900 sm:text-4xl">
            {{ item.title }}
          </h3>
          <p class="relative mt-2 font-display text-xl font-bold text-gradient">{{ item.pitch }}</p>
          <p class="relative mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">{{ item.body }}</p>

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

      <!-- Both together -->
      <div
        v-reveal
        class="relative mt-6 overflow-hidden rounded-3xl border border-electric-500/30 bg-gradient-to-r from-electric-600/20 via-ink-800 to-magenta-600/15 p-7 sm:p-9"
      >
        <div class="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div class="max-w-2xl">
            <p class="text-xs font-bold tracking-widest text-magenta-400 uppercase">Do both</p>
            <h3 class="mt-2 font-display text-2xl font-black text-gray-900 sm:text-3xl">
              Got a convoy or a new VTC to launch?
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-gray-500 sm:text-base">
              Use audio and a banner in one campaign. Tell listeners on air, and show visitors on the site. One request, one review, one price.
            </p>
          </div>
          <a
            :href="`mailto:${site.contact.email}`"
            class="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-sm font-bold text-gray-900 transition hover:bg-gray-100"
          >
            <AppIcon name="mail" :size="17" class="text-electric-300" />
            Ask us about both
          </a>
        </div>
      </div>
    </section>

    <!-- Steps -->
    <section class="wrap pb-16 lg:pb-24">
      <SectionHeading
        eyebrow="The process"
        title="Live in 5 simple steps"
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
          <h3 class="mt-4 font-display text-base font-bold text-gray-900">{{ step.title }}</h3>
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
          description="The things communities ask us most often."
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
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-white sm:text-5xl">
            Ready to share your community?
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-sm text-white/85 sm:text-base">
            Tell us about your VTC, convoy, server or event. We will help you pick the right products and get you on air.
          </p>
          <a
            :href="`mailto:${site.contact.email}`"
            class="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-display text-base font-bold text-gray-900 shadow-xl transition hover:bg-gray-100"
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
