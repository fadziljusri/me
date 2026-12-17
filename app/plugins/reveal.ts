import type { Directive } from 'vue'

/**
 * v-reveal: fades and lifts an element in the first time it scrolls into view.
 * The value is an optional stagger delay in ms (e.g. v-reveal="i * 60").
 *
 * Progressive enhancement: the prerendered HTML is fully visible. Only elements that are
 * still below the fold when the page hydrates get hidden, so nothing visible ever flashes.
 * Skipped entirely under prefers-reduced-motion.
 */
type RevealEl = HTMLElement & { __revealCleanup?: () => void }

let observer: IntersectionObserver | undefined

function getObserver() {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const el = entry.target as RevealEl
      observer!.unobserve(el)
      el.classList.add('is-revealed')
    }
  }, { rootMargin: '0px 0px -8% 0px' })
  return observer
}

const reveal: Directive<RevealEl, number | undefined> = {
  getSSRProps: () => ({}),

  mounted(el, { value }) {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Already on screen at hydration: leave it alone
    if (el.getBoundingClientRect().top < window.innerHeight) return

    if (value) el.style.transitionDelay = `${value}ms`
    el.classList.add('reveal')

    // Once revealed, drop the classes so hover transitions on the element work normally
    // (Adding .reveal also transitions opacity 1 → 0; that first transitionend must not count.)
    const onEnd = (event: TransitionEvent) => {
      if (event.target !== el || event.propertyName !== 'opacity') return
      if (!el.classList.contains('is-revealed')) return
      el.__revealCleanup?.()
    }
    el.addEventListener('transitionend', onEnd)
    el.__revealCleanup = () => {
      el.removeEventListener('transitionend', onEnd)
      el.classList.remove('reveal', 'is-revealed')
      el.style.transitionDelay = ''
      delete el.__revealCleanup
    }

    getObserver().observe(el)
  },

  beforeUnmount(el) {
    observer?.unobserve(el)
    el.__revealCleanup?.()
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
})

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: typeof reveal
  }
}
