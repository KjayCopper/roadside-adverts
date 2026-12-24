<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { formatPrice } from '@/config/pricing'
import { listInvoices, payInvoice } from '@/services/campaigns'

const route = useRoute()
const paymentReturned = route.query.payment === 'returned'

const invoices = ref([])
const loading = ref(true)
const loadError = ref('')
const payingSlug = ref('')
const payError = ref('')

function formatDate(value) {
  if (!value) return ''
  const text = String(value).slice(0, 10)
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  if (!match) return text
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
  if (Number.isNaN(date.getTime())) return text
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

function formatPence(pence) {
  return formatPrice((Number(pence) || 0) / 100)
}

onMounted(async () => {
  try {
    const data = await listInvoices()
    invoices.value = data.invoices || []
  } catch (err) {
    loadError.value = err?.message || 'Could not load your invoices.'
  } finally {
    loading.value = false
  }
})

async function handlePay(invoice) {
  payError.value = ''
  payingSlug.value = invoice.slug
  try {
    const url = await payInvoice(invoice.slug)
    window.location.href = url
  } catch (err) {
    payError.value = err?.message || 'Could not start payment.'
    payingSlug.value = ''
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
        Invoices
      </p>
      <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
        Your <span class="text-gradient">invoices.</span>
      </h1>

      <div
        v-if="paymentReturned"
        class="mt-6 flex items-start gap-3 rounded-2xl border border-electric-400/40 bg-gray-100 p-4 text-sm leading-relaxed text-gray-900"
        role="status"
      >
        <AppIcon name="check" :size="18" class="mt-0.5 shrink-0 text-electric-300" />
        <span>
          Thank you. If you completed your payment, our team will confirm it and your invoice will
          show as Paid.
        </span>
      </div>

      <p
        v-if="loadError"
        class="mt-8 flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-100 p-4 text-sm leading-relaxed text-live-400"
        role="alert"
      >
        <AppIcon name="alert" :size="18" class="mt-0.5 shrink-0" />
        <span>{{ loadError }}</span>
      </p>

      <p v-else-if="loading" class="mt-8 text-sm text-gray-500">Loading your invoices...</p>

      <div
        v-else-if="!invoices.length"
        class="card mt-8 flex flex-col items-start p-6 sm:p-8"
      >
        <span
          class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300"
        >
          <AppIcon name="ticket" :size="20" />
        </span>
        <h2 class="mt-4 font-display text-lg font-black tracking-tight text-gray-900">
          No invoices yet.
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-gray-500">
          Your invoice appears here as soon as the team approves your campaign. We also email you
          when it is ready.
        </p>
      </div>

      <template v-else>
        <p v-if="payError" class="mt-6 text-sm text-live-400" role="alert">
          {{ payError }}
        </p>

        <div class="mt-8 space-y-4">
          <article
            v-for="invoice in invoices"
            :key="invoice.id"
            class="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div>
              <div class="flex flex-wrap items-center gap-3">
                <p class="font-display text-lg font-black tracking-tight text-gray-900">
                  {{ invoice.campaignName }}
                </p>
                <span
                  v-if="invoice.status === 'paid'"
                  class="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-bold tracking-wide text-electric-300 uppercase"
                >
                  Paid
                </span>
                <span
                  v-else
                  class="inline-flex items-center rounded-full border border-gray-300 px-3 py-1 text-xs font-bold tracking-wide text-gray-900 uppercase"
                >
                  Unpaid
                </span>
              </div>
              <p class="mt-2 text-sm text-gray-500">
                Invoice <span class="text-gray-900">{{ invoice.number }}</span>
                <template v-if="invoice.issuedAt">
                  · Issued {{ formatDate(invoice.issuedAt) }}
                </template>
              </p>
              <p v-if="invoice.status === 'paid' && invoice.paymentDate" class="mt-1 text-sm text-gray-500">
                Paid on <span class="text-gray-900">{{ formatDate(invoice.paymentDate) }}</span>
              </p>
            </div>

            <div class="flex shrink-0 flex-col items-start gap-3 sm:items-end">
              <p class="font-display text-2xl font-black tracking-tight text-gray-900">
                {{ formatPence(invoice.amountPence) }}
              </p>
              <button
                v-if="invoice.canPay"
                type="button"
                :disabled="payingSlug === invoice.slug"
                class="inline-flex items-center justify-center gap-2 rounded-full cta-gradient px-6 py-3 font-display text-sm font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110 disabled:opacity-50"
                @click="handlePay(invoice)"
              >
                <AppIcon v-if="payingSlug === invoice.slug" name="loader" :size="16" />
                {{ payingSlug === invoice.slug ? 'Opening SumUp...' : 'Pay now' }}
              </button>
            </div>
          </article>
        </div>
      </template>

      <div class="mt-8">
        <RouterLink
          to="/account"
          class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
        >
          Back to your account
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
