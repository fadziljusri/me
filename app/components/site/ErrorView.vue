<script setup lang="ts">
import { profile } from '~/data/profile'

// Shared body for the 404 page (pages/[...slug].vue) and runtime errors (error.vue).
// `clear`: leave Nuxt's error state while navigating (only needed from error.vue).
const props = withDefaults(defineProps<{ statusCode?: number, clear?: boolean }>(), { statusCode: 404, clear: false })

const notFound = computed(() => props.statusCode === 404)
const heading = computed(() => (notFound.value ? 'This page doesn’t exist' : 'Something went wrong'))
const message = computed(() => (notFound.value
  ? 'The link may be old or mistyped. The site has two pages, Home and About, and the resume is one click away.'
  : 'The page failed to load. Try again, or head back to the home page.'))

useHead({
  title: `${heading.value} · ${profile.name}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})

function go(to: string) {
  if (props.clear) clearError({ redirect: to })
  else navigateTo(to)
}
</script>

<template>
  <section class="container-page py-16 md:py-24" aria-labelledby="error-title">
    <p class="figure text-[clamp(3.5rem,2.5rem+4vw,6rem)] text-decor" aria-hidden="true">{{ statusCode }}</p>
    <h1 id="error-title" class="mt-4 text-page font-black tracking-tight">{{ heading }}</h1>
    <p class="mt-4 max-w-[52ch] text-lg">{{ message }}</p>

    <div class="mt-8 flex flex-col gap-3 sm:flex-row">
      <a href="/" class="btn-primary" @click.prevent="go('/')">Go to the home page</a>
      <a href="/about/" class="btn-secondary" @click.prevent="go('/about')">Read about me</a>
      <a :href="profile.resumeUrl" target="_blank" rel="noopener" class="btn-secondary">
        View Resume
        <Fa icon="up-right-from-square" class="text-sm" aria-hidden="true" />
        <span class="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  </section>
</template>
