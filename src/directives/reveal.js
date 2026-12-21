/**
 * v-reveal — fades content in as it scrolls into view.
 *
 * Usage:
 *   <div v-reveal>...</div>
 *   <div v-reveal="{ delay: 120 }">...</div>
 *
 * Respects prefers-reduced-motion by showing everything immediately.
 */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let observer = null

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const el = entry.target
        const delay = Number(el.dataset.revealDelay || 0)
        window.setTimeout(() => el.classList.add('reveal-in'), delay)
        observer.unobserve(el)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  return observer
}

export default {
  mounted(el, binding) {
    if (prefersReducedMotion()) {
      el.classList.add('reveal-in')
      return
    }
    el.classList.add('reveal')
    if (binding.value?.delay) el.dataset.revealDelay = String(binding.value.delay)
    getObserver().observe(el)
  },
  unmounted(el) {
    observer?.unobserve(el)
  },
}
