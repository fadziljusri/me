<script setup lang="ts">
import { certification, profile } from '~/data/profile'

const years = useExperienceYears()

usePageSeo({
  title: `${profile.name} · ${profile.title}`,
  path: '/',
})

const credibility = computed(() => [
  { value: `${years.value}+ years`, label: 'Professional experience since 2017' },
  { value: 'AI-driven', label: 'Custom AI agents and MCP-enabled workflows' },
  { value: 'Stripe-certified', label: certification.name.replace('Stripe ', '') },
])
</script>

<template>
  <div>
    <section class="container-page pt-10 pb-12 sm:pt-16 md:pt-20 md:pb-16 lg:pt-24" aria-labelledby="hero-name">
      <p class="eyebrow">Hello, I'm</p>
      <h1 id="hero-name" class="mt-3 text-display font-black tracking-tight">
        {{ profile.name }}.
      </h1>
      <p class="mt-3 text-title font-bold text-balance text-body">
        {{ profile.title }}
      </p>
      <ul class="mt-3 flex flex-wrap gap-y-1 text-muted" aria-label="Engineering focus">
        <!-- Separator sits after each item so a wrapped line never starts with a dot -->
        <li
          v-for="item in profile.positioning"
          :key="item"
          class="after:mx-2 after:text-decor after:content-['·'] last:after:content-none"
        >
          {{ item }}
        </li>
      </ul>
      <p class="mt-6 max-w-[60ch] text-lg">
        I've spent {{ years }}+ years building production software, from payment SDKs and checkout flows to backend
        APIs and operational dashboards.
      </p>

      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a :href="profile.resumeUrl" target="_blank" rel="noopener" class="btn-primary">
          View Resume
          <Fa icon="up-right-from-square" class="text-sm" aria-hidden="true" />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
        <NuxtLink to="/about" class="btn-secondary">
          More About Me
          <Fa icon="arrow-right" class="text-sm" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
        <SocialLinks />
        <p class="flex items-center gap-2 text-muted">
          <Fa icon="location-dot" aria-hidden="true" />
          {{ profile.location }}
        </p>
      </div>
    </section>

    <section class="container-page pb-16 md:pb-20" aria-label="Highlights">
      <ul class="card grid divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0 *:min-w-0">
        <li v-for="item in credibility" :key="item.value" class="px-5 py-4 md:px-6 md:py-6">
          <p class="text-xl font-black text-heading md:text-2xl">{{ item.value }}</p>
          <p class="mt-1 text-sm text-muted">{{ item.label }}</p>
        </li>
      </ul>
    </section>
  </div>
</template>
