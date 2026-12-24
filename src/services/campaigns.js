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

/** Ask BOP to check SumUp status now (used when the customer returns from payment). */
export async function checkPaymentStatus(slug) {
  if (!slug) return { ok: true }
  return api(`/api/adverts/pay/${encodeURIComponent(slug)}/status`)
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
