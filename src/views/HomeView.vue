<script setup>
import AppIcon from '@/components/AppIcon.vue'
import PageHero from '@/components/PageHero.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import { site } from '@/config/site'

const packages = [
  {
    icon: 'volume',
    title: 'Audio adverts',
    body: 'Your advert plays on air in the station breaks. The breaks run at :00, :20 and :40 past the hour, every hour, next to the music.',
    points: [
      'Upload up to 10 audio files for one campaign',
      'Choose the start date, end date and how often it plays',
      'The station checks there is room in the schedule before it is approved',
    ],
  },
  {
    icon: 'globe',
    title: 'Website banners',
    body: 'Your banner shows on the Roadside Radio homepage, in the advert carousel, to everyone who visits the site.',
    points: [
      'Upload a ready-made image and link it to your website',
      'Shows only while your campaign is active',
      'The site picks a random mix of banners on each visit',
    ],
  },
]

const steps = [
  {
    icon: 'users',
    title: 'Create an account',
    body: 'Make an account on this site with your contact details. You will use it to send campaigns and follow their progress.',
  },
  {
    icon: 'ticket',
    title: 'Build your campaign',
    body: 'Pick audio, a banner or both. Choose your dates and how often the advert should play. Then upload your audio files or banner image.',
  },
  {
    icon: 'shield',
    title: 'We review it',
    body: 'The station team checks your campaign and your files. We approve it or decline it, and you see the result in your account.',
  },
  {
    icon: 'check',
    title: 'Confirm and pay',
    body: 'Once approved, the station sets the price. You pay, and the campaign is ready to run.',
  },
  {
    icon: 'radio-tower',
    title: 'Go live',
    body: 'On your start date the advert goes live. You can see if it is scheduled, active or finished in your account.',
  },
]

const audioSpecs = [
  'MP3, AAC, M4A, WAV, FLAC, OGG or WMA files',
  'Up to 10 files for one campaign, each up to 100 MB',
  'The advert plays in the breaks at :00, :20 and :40 past the hour',
  'The station checks schedule space when it approves the campaign',
]

const bannerSpecs = [
  'JPG, PNG, WebP or GIF image, up to 10 MB',
  'Add a link and a short text description for the banner',
  'Shown on the Roadside Radio homepage carousel',
  'You can send more than one banner for one campaign',
]

const statuses = [
  {
    label: 'Awaiting review',
    body: 'You sent the campaign. The station has not made a decision yet.',
    tone: 'text-magenta-400',
  },
  {
    label: 'Approved',
    body: 'The station said yes. Payment is the next step.',
    tone: 'text-electric-300',
  },
  {
    label: 'Scheduled',
    body: 'Paid and approved. The start date is still in the future.',
    tone: 'text-electric-300',
  },
  {
    label: 'Active',
    body: 'The campaign is running now.',
    tone: 'text-emerald-400',
  },
  {
    label: 'Declined',
    body: 'The station said no. You can change the campaign and send it again.',
    tone: 'text-gray-500',
  },
  {
    label: 'Expired',
    body: 'The end date passed. The campaign has stopped.',
    tone: 'text-gray-500',
  },
]

const faqs = [
  {
    q: 'Do I need an advert made already?',
    a: 'Yes. For audio adverts, send finished audio files that are ready to play. For banners, send a finished image. The station can tell you what works best before you start.',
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

</script>

<template>
  <div>
    <PageHero
      eyebrow="How adverts work"
      title="Advertise on Roadside Radio"
      description="Put your business on Roadside Radio. Run an audio advert in the station breaks, a banner on our homepage, or both. Here is how it works, from your first request to going live."
    >
      <div class="flex flex-wrap gap-3">
        <a
          :href="`mailto:${site.contact.email}`"
          class="inline-flex items-center gap-2 rounded-full cta-gradient px-6 py-3 font-display text-sm font-bold text-white transition hover:brightness-110"
        >
          <AppIcon name="mail" :size="17" />
          Ask us a question
        </a>
        <span
          class="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-100 px-5 py-3 text-sm font-medium text-gray-600"
        >
          <AppIcon name="clock" :size="16" class="text-electric-400" />
          Online applications are coming soon
        </span>
      </div>
    </PageHero>

    <!-- Ways to advertise -->
    <section class="wrap py-12 lg:py-16">
      <SectionHeading
        eyebrow="Two ways to advertise"
        title="On air and on the website"
        description="A campaign can use one of these, or both together."
      />

      <div class="mt-10 grid gap-5 lg:grid-cols-2">
        <article
          v-for="(item, i) in packages"
          :key="item.title"
          v-reveal="{ delay: i * 100 }"
          class="card p-7"
        >
          <span class="flex h-12 w-12 items-center justify-center rounded-xl cta-gradient text-white">
            <AppIcon :name="item.icon" :size="22" />
          </span>
          <h3 class="mt-5 font-display text-2xl font-black text-gray-900">{{ item.title }}</h3>
          <p class="mt-3 text-sm leading-relaxed text-gray-500">{{ item.body }}</p>
          <ul class="mt-5 space-y-2.5">
            <li
              v-for="point in item.points"
              :key="point"
              class="flex items-start gap-2.5 text-sm text-gray-600"
            >
              <AppIcon name="check" :size="16" class="mt-0.5 shrink-0 text-electric-400" />
              {{ point }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <!-- Steps -->
    <section class="wrap pb-12 lg:pb-16">
      <SectionHeading
        eyebrow="The process"
        title="From request to on air"
        description="Five steps. You can see where your campaign is at every stage."
      />

      <ol class="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <li
          v-for="(step, i) in steps"
          :key="step.title"
          v-reveal="{ delay: i * 80 }"
          class="card flex h-full flex-col p-6"
        >
          <div class="flex items-center gap-3">
            <span class="font-display text-3xl font-black text-gradient">{{ i + 1 }}</span>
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
    <section class="wrap pb-12 lg:pb-16">
      <SectionHeading
        eyebrow="What you need"
        title="Files and details"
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

    <!-- Campaign statuses -->
    <section class="wrap pb-12 lg:pb-16">
      <SectionHeading
        eyebrow="Your campaign"
        title="What the status means"
        description="Every campaign shows one status in your account."
      />

      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="status in statuses"
          :key="status.label"
          v-reveal
          class="rounded-2xl border border-gray-200 bg-gray-50/70 p-5"
        >
          <p class="font-display text-sm font-bold uppercase tracking-wide" :class="status.tone">
            {{ status.label }}
          </p>
          <p class="mt-2 text-sm leading-relaxed text-gray-500">{{ status.body }}</p>
        </li>
      </ul>
    </section>

    <!-- FAQ -->
    <section class="wrap pb-12 lg:pb-16">
      <div class="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <SectionHeading
          eyebrow="Questions"
          title="Advert FAQ"
          description="The things businesses ask us most often."
        />

        <ul class="divide-y divide-gray-200">
          <li v-for="(faq, i) in faqs" :key="faq.q">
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

    <!-- Contact strip -->
    <section class="wrap">
      <div
        class="flex flex-col items-start justify-between gap-6 rounded-3xl border border-gray-200 bg-gradient-to-r from-electric-600/15 via-magenta-600/15 to-electric-600/15 p-8 sm:flex-row sm:items-center"
      >
        <div>
          <h2 class="text-2xl">Want to advertise with us?</h2>
          <p class="mt-2 max-w-xl text-sm text-gray-500 sm:text-base">
            Online accounts and campaign applications are coming soon. In the meantime, email the
            station team and we will help you plan your campaign.
          </p>
        </div>
        <a
          :href="`mailto:${site.contact.email}`"
          class="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3.5 font-display text-sm font-bold text-gray-900 transition hover:bg-gray-100"
        >
          <AppIcon name="mail" :size="17" />
          {{ site.contact.email }}
        </a>
      </div>
    </section>
  </div>
</template>
