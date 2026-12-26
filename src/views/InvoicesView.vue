<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { formatPrice } from '@/config/pricing'
import { confirmInvoice, listInvoices } from '@/services/campaigns'

const route = useRoute()
const paymentReturned = route.query.payment === 'returned'

const invoices = ref([])
const loading = ref(true)
const loadError = ref('')
const paymentConfirmed = ref(false)

function formatPence(pence) {
  return formatPrice((Number(pence) || 0) / 100)
}

onMounted(async () => {
  // Back from SumUp: ask the BOP to verify the payment before we show the list.
  const returnedInvoice = String(route.query.invoice || '')
  if (paymentReturned && returnedInvoice) {
    try {
      const result = await confirmInvoice(returnedInvoice)
      paymentConfirmed.value = Boolean(result?.paid)
    } catch {
      paymentConfirmed.value = false
    }
  }
  try {
    const data = await listInvoices()
    invoices.value = data.invoices || []
  } catch (err) {
    loadError.value = err?.message || 'Could not load your invoices.'
  } finally {
    loading.value = false
  }
})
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
        <span v-if="paymentConfirmed">
          Thank you. Your payment has been received and your invoice now shows as Paid.
        </span>
        <span v-else>
          Thank you. If you completed your payment, it can take a moment to show as Paid. Refresh
          this page in a minute to check.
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

      <ul v-else class="mt-8 space-y-4" role="list">
        <li
          v-for="invoice in invoices"
          :key="invoice.id"
          class="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p class="font-display text-lg font-black tracking-tight text-gray-900">
              {{ invoice.number }}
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

          <div class="flex items-center justify-between gap-4 sm:justify-end">
            <p class="font-display text-xl font-black tracking-tight text-gray-900">
              {{ formatPence(invoice.amountPence) }}
            </p>
            <RouterLink
              :to="`/invoices/${invoice.slug}`"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:text-electric-300"
            >
              <AppIcon name="eye" :size="16" />
              View
            </RouterLink>
          </div>
        </li>
      </ul>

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
