<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { formatPrice } from '@/config/pricing'
import { confirmInvoice, getInvoice, invoicePdfUrl, payInvoice } from '@/services/campaigns'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))

const invoice = ref(null)
const loading = ref(true)
const loadError = ref('')
const paying = ref(false)
const payError = ref('')

const pdfViewerUrl = computed(() => {
  if (!invoice.value) return ''
  // The version key makes the viewer reload when the status changes,
  // for example after the team marks the invoice as paid.
  const version = `${invoice.value.status}-${invoice.value.paymentDate || ''}`
  return `${invoicePdfUrl(slug.value)}?v=${encodeURIComponent(version)}`
})

const pdfDownloadUrl = computed(() => invoicePdfUrl(slug.value, { download: true }))

function formatPence(pence) {
  return formatPrice((Number(pence) || 0) / 100)
}

onMounted(async () => {
  // Back from SumUp: ask the BOP to verify the payment first.
  if (route.query.payment === 'returned') {
    try {
      await confirmInvoice(slug.value)
    } catch {
      /* fall through: the invoice view still loads */
    }
  }
  try {
    const data = await getInvoice(slug.value)
    invoice.value = data.invoice || null
    if (!invoice.value) loadError.value = 'Invoice not found.'
  } catch (err) {
    loadError.value = err?.message || 'Could not load this invoice.'
  } finally {
    loading.value = false
  }
})

async function handlePay() {
  if (!invoice.value) return
  payError.value = ''
  paying.value = true
  try {
    const url = await payInvoice(invoice.value.slug)
    window.location.href = url
  } catch (err) {
    payError.value = err?.message || 'Could not start payment.'
    paying.value = false
  }
}
</script>

<template>
  <section class="wrap py-14 lg:py-20">
    <div class="mx-auto max-w-4xl">
      <RouterLink
        to="/invoices"
        class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
      >
        <AppIcon name="chevron-left" :size="16" />
        All invoices
      </RouterLink>

      <p
        v-if="loadError"
        class="mt-8 flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-100 p-4 text-sm leading-relaxed text-live-400"
        role="alert"
      >
        <AppIcon name="alert" :size="18" class="mt-0.5 shrink-0" />
        <span>{{ loadError }}</span>
      </p>

      <p v-else-if="loading" class="mt-8 text-sm text-gray-500">Loading invoice...</p>

      <template v-else-if="invoice">
        <div class="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div class="flex flex-wrap items-center gap-3">
              <h1 class="font-display text-3xl font-black tracking-tight text-gray-900">
                {{ invoice.number }}
              </h1>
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
              {{ invoice.campaignName }} ·
              <span class="font-semibold text-gray-900">{{ formatPence(invoice.amountPence) }}</span>
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <a
              :href="pdfDownloadUrl"
              class="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:text-electric-300"
            >
              <AppIcon name="arrow-down" :size="16" />
              Download PDF
            </a>
            <button
              v-if="invoice.canPay"
              type="button"
              :disabled="paying"
              class="inline-flex items-center justify-center gap-2 rounded-full cta-gradient px-6 py-2.5 font-display text-sm font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110 disabled:opacity-50"
              @click="handlePay"
            >
              <AppIcon v-if="paying" name="loader" :size="16" />
              {{ paying ? 'Opening SumUp...' : 'Pay now' }}
            </button>
          </div>
        </div>

        <p v-if="payError" class="mt-4 text-sm text-live-400" role="alert">
          {{ payError }}
        </p>

        <div
          class="mt-6 overflow-hidden rounded-2xl border border-gray-200 bg-gray-100"
        >
          <iframe
            :src="pdfViewerUrl"
            :title="`Invoice ${invoice.number}`"
            class="block h-[80vh] min-h-[520px] w-full border-0"
          />
        </div>

        <p class="mt-3 text-xs leading-relaxed text-gray-500">
          If the invoice does not show in the viewer, use "Download PDF" to open it.
        </p>

        <div class="mt-8">
          <RouterLink
            to="/account"
            class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
          >
            Back to your account
            <AppIcon name="arrow-right" :size="16" />
          </RouterLink>
        </div>
      </template>

      <div v-else class="mt-8">
        <RouterLink
          to="/invoices"
          class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
        >
          Back to invoices
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
