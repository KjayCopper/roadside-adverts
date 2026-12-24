<script setup>
import AppIcon from '@/components/AppIcon.vue'
import HexagonField from '@/components/HexagonField.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { site } from '@/config/site'

const heroStats = [
  { tag: 'Audio adverts', value: '49%', label: 'more ad awareness for brands on radio' },
  { tag: 'Seen online', value: '21%', label: 'who recall the ad search for the brand online' },
  { tag: 'Trust', value: '67%', label: 'trust a brand more after a radio ad' },
]

const usps = [
  {
    icon: 'volume',
    title: 'In the station breaks.',
    body: 'Your advert plays between songs, with the frequency based on the package you choose.',
  },
  {
    icon: 'users',
    title: 'Reach more people.',
    body: 'Get your business in front of Roadside Radio listeners and website visitors.',
  },
  {
    icon: 'shield',
    title: 'Simple and straightforward.',
    body: 'Send us your advert and our team will review it before your campaign goes live.',
  },
  {
    icon: 'sparkle',
    title: 'Audio and banner together.',
    body: 'Choose one service or combine both to give your business more exposure.',
  },
]

const products = [
  {
    key: 'audio',
    icon: 'volume',
    title: 'Audio adverts',
    pitch: 'Be heard. Every hour.',
    body: 'Your advert plays during our scheduled station breaks. Choose how often your advert is heard each hour.',
    priceLabel: 'From',
    price: site.pricing.audioFrom,
    priceNote: 'a month',
    points: [
      'Your advert played throughout the day',
      'Choose how often your advert plays',
      'Reach Roadside Radio listeners',
    ],
  },
  {
    key: 'combo',
    icon: 'sparkle',
    title: 'Audio + banner',
    pitch: 'Be heard. Be seen.',
    body: 'Get heard and seen with audio advertising on Roadside Radio and a banner on our website.',
    priceLabel: 'From',
    price: site.pricing.comboFrom,
    priceNote: 'a month',
    points: [
      'Get your business heard and seen',
      'Advertise on radio and website',
      'Reach more potential customers',
    ],
  },
  {
    key: 'banner',
    icon: 'globe',
    title: 'Website banners',
    pitch: 'Be seen. Every visit.',
    body: 'Your banner appears on the Roadside Radio website, giving you visibility to website visitors.',
    priceLabel: 'From',
    price: site.pricing.bannerFrom,
    priceNote: 'a month',
    points: [
      'Your banner displayed on our website',
      'Keep your business visible',
      'Reach website visitors',
    ],
  },
]

const steps = [
  {
    icon: 'users',
    title: 'Create an account',
    body: 'Sign up and log in. This is where you build and submit your campaigns.',
  },
  {
    icon: 'ticket',
    title: 'Pick your products',
    body: 'Choose audio, a banner or both. You see the price as you choose. Add your dates, play rate and advert.',
  },
  {
    icon: 'shield',
    title: 'We check it',
    body: 'Our team reviews your advert. We will tell you if anything needs to change.',
  },
  {
    icon: 'check',
    title: 'Pay after approval',
    body: 'Once approved, we email you a secure SumUp payment link. Your campaign is locked in when payment arrives.',
  },
  {
    icon: 'radio-tower',
    title: 'Go live',
    body: 'Once we receive your payment, your advert goes live. Your full run starts from the day payment arrives.',
  },
]

const faqs = [
  {
    q: 'How do I pay?',
    a: "Once your campaign has been approved, you'll receive an email confirming the price and prompting you to pay securely through our third-party payment provider, SumUp. Your campaign will not go live until payment has been received.",
  },
  {
    q: 'Do I need to provide my own advert?',
    a: "No. If you already have an advert, you can submit it for review. If you need us to create one, get in touch and we'll provide a quote based on what you need.",
  },
  {
    q: 'How long does it take for my advert to go live?',
    a: "Once we've received your submission, our team will review it and confirm the details. Your campaign goes live once it has been approved and payment has been received. Your full run starts from the day payment arrives.",
  },
  {
    q: 'Can I choose how often my advert plays?',
    a: 'Yes. We offer different advertising packages that determine how many times your advert plays each hour. You can choose the frequency that suits your campaign.',
  },
  {
    q: 'Can I advertise on the website as well as the radio?',
    a: 'Absolutely! You can choose audio advertising, website banner advertising, or combine both to give your business more exposure.',
  },
  {
    q: 'Can my advert be rejected?',
    a: "Yes. All submissions are reviewed before approval. If your advert doesn't meet our requirements, we'll let you know if changes are needed. We reserve the right to decline advertising that isn't suitable for the station.",
  },
]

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
            <p class="flex items-center gap-3 text-[11px] font-bold tracking-[0.22em] text-gray-400 uppercase">
              <span class="h-px w-6 cta-gradient" />
              Roadside Radio advertising
            </p>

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
              <RouterLink
                to="/register"
                class="inline-flex items-center gap-2 rounded-full cta-gradient px-8 py-4 font-display text-base font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110"
              >
                <AppIcon name="arrow-right" :size="18" />
                Get started
              </RouterLink>
              <a
                href="#products"
                class="inline-flex items-center gap-2 rounded-full border border-gray-300 px-7 py-4 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100"
              >
                See prices
                <AppIcon name="arrow-down" :size="16" class="text-electric-300" />
              </a>
            </div>

            <p class="mt-4 text-xs text-gray-400">
              Already have an account?
              <RouterLink to="/login" class="font-semibold text-electric-300 hover:text-gray-900">
                Log in
              </RouterLink>
            </p>
          </div>

          <!-- Hero visual: tilted offer card, sticker and banner card -->
          <div class="relative mx-auto w-full max-w-md" aria-hidden="true">
            <div class="relative -rotate-2 rounded-3xl ring-gradient bg-ink-800/95 p-6 shadow-2xl sm:p-7">
              <div class="flex items-center justify-between">
                <p class="font-display text-xs font-black tracking-[0.22em] text-gray-400 uppercase">The offer</p>
              </div>

              <div class="mt-5 divide-y divide-gray-200/60">
                <div class="flex items-center justify-between gap-4 pb-4">
                  <div>
                    <p class="font-display text-[11px] font-black tracking-[0.2em] text-electric-300 uppercase">01</p>
                    <p class="font-display text-xl leading-tight font-black tracking-tight text-gray-900 uppercase">Audio adverts</p>
                  </div>
                  <div class="shrink-0 text-right">
                    <p class="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Starting from</p>
                    <p class="font-display text-3xl leading-none font-black text-gradient">{{ site.pricing.audioFrom }}</p>
                  </div>
                </div>
                <div class="flex items-center justify-between gap-4 pt-4">
                  <div>
                    <p class="font-display text-[11px] font-black tracking-[0.2em] text-magenta-400 uppercase">02</p>
                    <p class="font-display text-xl leading-tight font-black tracking-tight text-gray-900 uppercase">Website banners</p>
                  </div>
                  <div class="shrink-0 text-right">
                    <p class="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Starting from</p>
                    <p class="font-display text-3xl leading-none font-black text-gradient">{{ site.pricing.bannerFrom }}</p>
                  </div>
                </div>
                <div class="flex items-center justify-between gap-4 pt-4">
                  <div>
                    <p class="font-display text-[11px] font-black tracking-[0.2em] text-live-400 uppercase">03</p>
                    <p class="font-display text-xl leading-tight font-black tracking-tight text-gray-900 uppercase">Both together</p>
                  </div>
                  <div class="shrink-0 text-right">
                    <p class="text-[10px] font-bold tracking-widest text-gray-400 uppercase">Starting from</p>
                    <p class="font-display text-3xl leading-none font-black text-gradient">{{ site.pricing.comboFrom }}</p>
                  </div>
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
            <dt class="sr-only">{{ stat.tag }}: {{ stat.label }}</dt>
            <dd class="mb-1.5 text-[10px] font-black tracking-[0.18em] text-white/70 uppercase">{{ stat.tag }}</dd>
            <dd class="font-display text-3xl leading-none font-black sm:text-4xl">
              {{ stat.value }}<span class="align-super text-base sm:text-lg">*</span>
            </dd>
            <dd class="mt-1.5 text-[11px] leading-snug font-bold tracking-wide text-white/85 uppercase sm:text-xs">
              {{ stat.label }}
            </dd>
          </div>
        </dl>

      </div>
    </section>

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
            No fuss. No long contracts. Already have an advert? Send it over and we'll review it before
            getting your campaign live. Need us to create one? Get in touch and we'll put together a quote.
            Advertising made simple.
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

    <!-- Products with pricing -->
    <section id="products" class="border-y border-gray-200 bg-ink-800/30 py-16 lg:py-24">
      <div class="wrap">
        <div class="mx-auto max-w-3xl text-center">
          <p class="mb-3 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase">
            One product or both. Zero guesswork.
          </p>
          <h2 class="text-4xl leading-none font-black tracking-tight uppercase sm:text-5xl lg:text-6xl">
            Pick your reach.<br />
            <span class="text-gradient">Get your price.</span>
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Clear starting prices. Take one, or take both together.
          </p>
        </div>

        <div class="mt-12 grid gap-6 lg:grid-cols-3">
          <article
            v-for="(item, i) in products"
            :key="item.key"
            v-reveal="{ delay: i * 120 }"
            class="group relative flex flex-col overflow-hidden rounded-3xl ring-gradient bg-ink-800/85 p-7 transition duration-300 hover:-translate-y-1 sm:p-9"
            :class="item.key === 'combo' ? 'z-10 shadow-[0_0_55px_-12px_rgba(244,63,94,0.65)] lg:scale-[1.05]' : ''"
          >
            <p
              v-if="item.key === 'combo'"
              class="absolute top-0 right-0 z-10 rounded-bl-2xl cta-gradient px-4 py-2 font-display text-[11px] font-black tracking-[0.18em] text-white uppercase shadow-lg"
            >
              Most popular
            </p>

            <div
              class="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-[90px] transition group-hover:scale-110"
              :class="item.key === 'audio' ? 'bg-electric-600/25' : item.key === 'banner' ? 'bg-magenta-600/20' : 'bg-live-600/35'"
              aria-hidden="true"
            />

            <div class="relative">
              <span class="flex h-14 w-14 items-center justify-center rounded-2xl cta-gradient text-white shadow-lg">
                <AppIcon :name="item.icon" :size="26" />
              </span>
            </div>

            <h3 class="relative mt-6 font-display text-3xl font-black tracking-tight text-gray-900 uppercase sm:text-4xl">
              {{ item.title }}
            </h3>
            <p class="relative mt-1 font-display text-xl font-black tracking-tight text-gradient uppercase">{{ item.pitch }}</p>
            <p class="relative mt-4 text-sm leading-relaxed text-gray-500 sm:text-base">{{ item.body }}</p>

            <!-- Price -->
            <div class="relative mt-6 rounded-2xl border border-gray-200 bg-ink-900/60 px-5 py-4">
              <div class="flex items-end gap-3">
                <span class="pb-1.5 text-xs font-bold tracking-widest text-gray-400 uppercase">{{ item.priceLabel }}</span>
                <span class="font-display text-5xl leading-none font-black text-gradient sm:text-6xl">{{ item.price }}</span>
                <span class="pb-1.5 text-xs text-gray-400">{{ item.priceNote }}</span>
              </div>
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
          </article>
        </div>

      </div>
    </section>

    <!-- Steps -->
    <section class="wrap py-16 lg:py-24">
      <SectionHeading
        eyebrow="The process"
        title="From idea to on air in 5 steps"
        description="Log in, pick your products and see your price. We check it, then you pay and go live."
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

      <p class="mt-6 text-sm text-gray-500">
        Need us to make your audio advert? Get in touch and we will give you a quote.
      </p>
    </section>

    <!-- FAQ -->
    <section class="wrap pb-16 lg:pb-24">
      <SectionHeading
        eyebrow="Questions"
        title="Advert FAQ"
        description="The things people ask us most often."
      />

      <ul class="mt-8 divide-y divide-gray-200">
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
          <p class="mt-5 text-xs text-white/75">
            New here?
            <RouterLink to="/register" class="font-semibold text-white underline underline-offset-2 hover:text-white/80">
              Create an account
            </RouterLink>
          </p>
        </div>
      </div>
    </section>

    <!-- Source note -->
    <p class="wrap pt-6 pb-2 text-center text-[11px] leading-relaxed text-gray-500">
      * Sources: Radiocentre Radiogauge (over 800 campaigns), Radiocentre Big Audio Datamine and RTL study via Radiocentre.
    </p>
  </div>
</template>
