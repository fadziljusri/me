import tailwindcss from '@tailwindcss/vite'
import { themeInitScript } from './app/theme-init'

const siteUrl = 'https://fadziljusri.com'
const description = 'Fadzil Jusri is a Full-Stack Software Engineer in Malaysia, specializing in payment and subscription systems, software architecture and AI-driven engineering.'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',

  // Pages are prerendered to static HTML by `nuxt generate`, then hydrate in the browser
  ssr: true,

  devtools: { enabled: true },

  modules: ['@vite-pwa/nuxt', '@nuxt/eslint'],

  // Folders group components but don't prefix their names (site/SiteHeader.vue → <SiteHeader>)
  components: [{ path: '~/components', pathPrefix: false }],

  css: ['@fortawesome/fontawesome-svg-core/styles.css', '~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  // Bundle Font Awesome into the server build so the server-side renderer and the icon
  // plugin share one icon library (otherwise icons are missing from the prerendered HTML)
  build: {
    transpile: ['@fortawesome/fontawesome-svg-core', '@fortawesome/vue-fontawesome'],
  },

  experimental: {
    // Prerender 404.html as a real page (pages/[...slug].vue) instead of an empty client-rendered shell,
    // so it ships the layout and the theme script like every other page
    prerenderErrorPages: true,
  },

  nitro: {
    prerender: {
      routes: ['/', '/about'],
      crawlLinks: true,
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'Fadzil Jusri' },
        { name: 'theme-color', content: '#0e1726' },
        { property: 'og:site_name', content: 'Fadzil Jusri' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: `${siteUrl}/og-image.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Fadzil Jusri, Full-Stack Software Engineer' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: `${siteUrl}/og-image.png` },
      ],
      // Applies a saved light preference before first paint. Set here (not in app.vue) so every generated page,
      // including 404.html, which renders through error.vue, gets it.
      script: [{ innerHTML: themeInitScript, tagPosition: 'head', tagPriority: 'critical' }],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        // Body text (the LCP element) and headings: fetch fonts with the HTML instead of after the CSS
        { rel: 'preload', href: '/fonts/lato-400.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/fonts/lato-900.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
      ],
    },
  },

  runtimeConfig: {
    public: { siteUrl, description },
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Fadzil Jusri',
      short_name: 'Fadzil Jusri',
      description,
      theme_color: '#0e1726',
      background_color: '#0e1726',
      icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
    },
    generateSW: {
      navigateFallback: null,
      globPatterns: ['**/*.{js,css,html,png,jpg,webp,svg,ico,woff2}'],
    },
  },
})
