<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { site } from '@/config/site'
import { authUser, signOut } from '@/services/auth'
import { checkPaymentStatus, listCampaigns } from '@/services/campaigns'

const route = useRoute()
const router = useRouter()
const pending = ref(false)
const submitted = computed(() => route.query.submitted === '1')
const paymentReturned = computed(() => route.query.payment === 'returned')
const returnedCampaign = computed(() =>
  typeof route.query.campaign === 'string' ? route.query.campaign : '',
)

const total = ref(null)
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  if (paymentReturned.value && returnedCampaign.value) {
    checkPaymentStatus(returnedCampaign.value).catch(() => {
      /* the background check will still pick the payment up */
    })
  }
  try {
    const data = await listCampaigns()
    total.value = Number(data.total) || 0
  } catch (err) {
    loadError.value = err?.message || 'Could not load your campaigns.'
  } finally {
    loading.value = false
  }
})

async function handleSignOut() {
  pending.value = true
  try {
    await signOut()
    await router.push('/')
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section class="wrap py-14 lg:py-20">
    <div class="mx-auto max-w-3xl">
      <p
        class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
      >
        <span class="h-px w-6 cta-gradient" />
        Your account
      </p>
      <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
        Hello, <span class="text-gradient">{{ authUser?.name || 'there' }}.</span>
      </h1>
      <p class="mt-4 text-sm text-gray-500 sm:text-base">
        You are logged in as <span class="text-gray-900">{{ authUser?.email }}</span>.
      </p>

      <div
        v-if="submitted"
        class="mt-6 flex items-start gap-3 rounded-2xl border border-electric-400/40 bg-gray-100 p-4 text-sm leading-relaxed text-gray-900"
        role="status"
      >
        <AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-electric-300" />
        <span>
          Your campaign has been submitted. The station will review it and email you with the
          decision.
        </span>
      </div>

      <div
        v-if="paymentReturned"
        class="mt-6 flex items-start gap-3 rounded-2xl border border-electric-400/40 bg-gray-100 p-4 text-sm leading-relaxed text-gray-900"
        role="status"
      >
        <AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-electric-300" />
        <span>
          Thank you for your payment. If SumUp confirms it, we will mark your campaign paid. Your
          full run starts on the day you paid.
        </span>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2">
        <!-- Campaign count -->
        <div class="card flex flex-col p-6 sm:p-8">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
            <AppIcon name="ticket" :size="20" />
          </span>
          <p class="mt-4 text-xs font-bold tracking-[0.18em] text-gray-400 uppercase">
            Number of campaigns
          </p>
          <p class="mt-2 font-display text-5xl font-black tracking-tight text-gray-900">
            <template v-if="loading">...</template>
            <template v-else-if="loadError">-</template>
            <template v-else>{{ total }}</template>
          </p>
          <p v-if="loadError" class="mt-2 text-xs leading-relaxed text-live-400">
            {{ loadError }}
          </p>
        </div>

        <!-- Create campaign -->
        <div class="card flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
              <AppIcon name="plus" :size="20" />
            </span>
            <h2 class="mt-4 font-display text-lg font-black tracking-tight text-gray-900">
              Start something new.
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-gray-500">
              Pick your products, see your price and submit your advert.
            </p>
          </div>
          <RouterLink
            to="/campaigns/new"
            class="mt-6 inline-flex items-center justify-center gap-2 rounded-full cta-gradient px-6 py-4 font-display text-sm font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110"
          >
            <AppIcon name="plus" :size="16" />
            Create campaign
          </RouterLink>
        </div>
      </div>

      <p class="mt-6 text-xs leading-relaxed text-gray-400">
        Need us to make your audio advert, or have a question?
        <a
          :href="`mailto:${site.contact.email}`"
          class="font-semibold text-electric-300 hover:text-gray-900"
        >
          {{ site.contact.email }}
        </a>
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          :disabled="pending"
          class="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100 disabled:opacity-50"
          @click="handleSignOut"
        >
          Log out
        </button>
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
        >
          Back to the home page
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
