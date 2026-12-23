/**
 * Customer campaign calls. All requests go through the BOP account API.
 */
import { api } from '@/services/auth'

export async function listCampaigns() {
  return api('/api/adverts/campaigns')
}
