import AOS from 'aos'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    AOS.init({ once: true, offset: 0, throttleDelay: 0 })
  })

  // Pick up elements rendered by newly visited pages
  nuxtApp.hook('page:finish', () => {
    AOS.refreshHard()
  })
})
