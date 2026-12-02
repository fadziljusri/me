const description = 'Programmer and developer currently living in Kuala Lumpur, Malaysia'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  // Client-side rendered SPA, same as the previous `mode: 'spa'` setup
  ssr: false,

  devtools: { enabled: true },

  modules: ['@vite-pwa/nuxt'],

  css: [
    'bulma/css/bulma.min.css',
    '@fortawesome/fontawesome-svg-core/styles.css',
    'aos/dist/aos.css',
    '~/assets/css/main.css',
  ],

  app: {
    head: {
      title: 'Fadzil Jusri',
      // Bulma 1 follows the OS dark mode by default; keep the original light theme
      htmlAttrs: { lang: 'en', 'data-theme': 'light' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        {
          name: 'keywords',
          content: 'Fadzil Jusri, fadziljusri, software developer, full-stack developer, freelancer, portfolio, Universiti Teknologi PETRONAS, Malaysia, MY',
        },
        { name: 'author', content: 'Fadzil Jusri' },
        { name: 'theme-color', content: '#3273dc' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Titillium+Web&display=swap' },
      ],
    },
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Fadzil Jusri',
      short_name: 'Fadzil Jusri',
      description,
      theme_color: '#3273dc',
      background_color: '#363636',
      icons: [{ src: '/icon.png', sizes: '128x128', type: 'image/png' }],
    },
    generateSW: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,jpg,svg,ico}'],
    },
  },
})
