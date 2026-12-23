/**
 * Customer account calls for the adverts site.
 *
 * Sessions are HTTP-only cookies, so every request includes credentials.
 * The API is reached same-origin through the nginx /bop/ proxy (Vite dev
 * server mirrors this proxy). VITE_BOP_API_BASE_URL is optional and only
 * needed when the site calls the BOP directly.
 */
import { ref } from 'vue'

import { site } from '@/config/site'

const API_BASE = String(site.apiBaseUrl || '').trim().replace(/\/+$/, '')

/** Base URL for API calls, exported for upload helpers that bypass `api`. */
export const apiBaseUrl = API_BASE

/** Signed-in customer, shared by the header and every view. */
export const authUser = ref(null)
export const authChecked = ref(false)

let pendingCheck = null

export async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    cache: 'no-store',
    ...options,
    headers: {
      ...(typeof options.body === 'string' ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  })

  let payload = null
  try {
    payload = await response.json()
  } catch {
    /* non-JSON responses become a friendly error below */
  }

  if (!response.ok) {
    throw new Error(payload?.error || `Request failed (${response.status}).`)
  }

  return payload || {}
}

/** Returns null instead of throwing when there is no usable session. */
export async function getAuthUser({ force = false } = {}) {
  if (authChecked.value && !force) return authUser.value
  if (pendingCheck) return pendingCheck

  pendingCheck = (async () => {
    try {
      const { customer } = await api('/api/adverts/auth/session')
      authUser.value = customer || null
    } catch {
      authUser.value = null
    } finally {
      authChecked.value = true
      pendingCheck = null
    }
    return authUser.value
  })()

  return pendingCheck
}

export async function signIn({ email, password, remember }) {
  const { customer } = await api('/api/adverts/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, remember }),
  })
  authUser.value = customer
  authChecked.value = true
  return customer
}

export async function signUp({ name, email, password }) {
  const { customer } = await api('/api/adverts/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
  authUser.value = customer
  authChecked.value = true
  return customer
}

export async function signOut() {
  try {
    await api('/api/adverts/auth/logout', { method: 'POST' })
  } finally {
    authUser.value = null
    authChecked.value = true
  }
}
