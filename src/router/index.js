import { createRouter, createWebHistory } from 'vue-router'
import { site } from '@/config/site'
import { getAuthUser } from '@/services/auth'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: null },
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: 'Log in', guestOnly: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { title: 'Create an account', guestOnly: true },
  },
  {
    path: '/account',
    name: 'account',
    component: () => import('@/views/AccountView.vue'),
    meta: { title: 'Your account', requiresAuth: true },
  },
  {
    path: '/invoices',
    name: 'invoices',
    component: () => import('@/views/InvoicesView.vue'),
    meta: { title: 'Invoices', requiresAuth: true },
  },
  {
    path: '/invoices/:slug',
    name: 'invoice-view',
    component: () => import('@/views/InvoiceDetailView.vue'),
    meta: { title: 'Invoice', requiresAuth: true },
  },
  {
    path: '/campaigns/new',
    name: 'campaign-new',
    component: () => import('@/views/NewCampaignView.vue'),
    meta: { title: 'Create a campaign', requiresAuth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.path === from.path) return false
    return { top: 0 }
  },
})

router.beforeEach(async (to) => {
  // Re-check with the server on every page access so a sign-out or session
  // expiry is picked up straight away.
  const user = await getAuthUser({ force: true })

  if (to.meta.guestOnly && user) return { name: 'account' }

  if (to.meta.requiresAuth && !user) {
    return to.fullPath && to.fullPath !== '/account'
      ? { name: 'login', query: { redirect: to.fullPath } }
      : { name: 'login' }
  }

  return true
})

router.afterEach((to) => {
  document.title = to.meta?.title
    ? `${to.meta.title} | ${site.name}`
    : `${site.name} - ${site.tagline}`
})

export default router
