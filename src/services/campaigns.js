/**
 * Customer campaign calls. All requests go through the BOP account API.
 */
import { api, apiBaseUrl } from '@/services/auth'

export async function listCampaigns() {
  return api('/api/adverts/campaigns')
}

/** Submit a new campaign for approval. */
export async function createCampaign(payload) {
  return api('/api/adverts/campaigns', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

/** The signed-in customer's invoices. */
export async function listInvoices() {
  return api('/api/adverts/invoices')
}

/** One invoice with its breakdown. */
export async function getInvoice(slug) {
  return api(`/api/adverts/invoices/${encodeURIComponent(slug)}`)
}

/** PDF address for one invoice. download=true sends it as a file. */
export function invoicePdfUrl(slug, { download = false } = {}) {
  const base = `${apiBaseUrl}/api/adverts/invoices/${encodeURIComponent(slug)}/pdf`
  return download ? `${base}?download=1` : base
}

/** Ask the BOP to check SumUp and mark the invoice paid if payment arrived. */
export async function confirmInvoice(slug) {
  return api(`/api/adverts/invoices/${encodeURIComponent(slug)}/confirm`, {
    method: 'POST',
  })
}

/** Create a SumUp checkout for one unpaid invoice and return its page URL. */
export async function payInvoice(slug) {
  const data = await api(`/api/adverts/invoices/${encodeURIComponent(slug)}/pay`, {
    method: 'POST',
  })
  if (!data?.url) throw new Error('Could not start payment.')
  return data.url
}

/** Upload a customer file to the BOP pending folder. kind: 'image' | 'audio'. */
export async function uploadCustomerFile(kind, file) {
  const form = new FormData()
  form.append('file', file)

  const response = await fetch(`${apiBaseUrl}/api/adverts/uploads/${kind}`, {
    method: 'POST',
    credentials: 'include',
    cache: 'no-store',
    body: form,
  })

  let payload = null
  try {
    payload = await response.json()
  } catch {
    /* non-JSON responses become a friendly error below */
  }

  if (!response.ok) {
    throw new Error(payload?.error || `Upload failed (${response.status}).`)
  }

  return payload || {}
}
