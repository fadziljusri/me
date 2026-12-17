<script setup lang="ts">
import { certification, positioning, profile } from '~/data/profile'

const years = useExperienceYears()

usePageSeo({
  title: `${profile.name} · ${profile.title}`,
  path: '/',
})

// Results first: these are the facts a hiring manager can check against the CV
const proof = computed(() => [
  // Wording follows the CV: the checkout volume is tied to its ~2.5-year window; the SDK count is still growing
  { value: 'US$132M+', label: 'Gross payment volume over about 2.5 years through the Mindvalley checkout whose frontend I built' },
  { value: '7+ payment pages', label: 'Running on the reusable payment SDK I delivered, and counting' },
  { value: 'Stripe-certified', label: `${certification.name.replace('Stripe ', '')}, ${certification.year}` },
  { value: `${years.value}+ years`, label: 'Building production software at Mindvalley, SOCAR and Kidocode' },
])
const lead = computed(() => proof.value[0]!)
const lines = computed(() => proof.value.slice(1))
</script>

<template>
  <section class="container-page pt-10 pb-16 sm:pt-16 md:pt-20 md:pb-20 lg:pt-24" aria-labelledby="hero-name">
    <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-12 xl:gap-16 *:min-w-0">
      <div>
        <p class="eyebrow rise">Hello, I'm</p>
        <h1 id="hero-name" class="rise mt-3 text-display font-black tracking-tight" style="--rise-delay: 60ms">
          {{ profile.name }}.
        </h1>
        <p class="rise mt-3 text-title font-bold text-balance text-body" style="--rise-delay: 120ms">
          {{ profile.title }}
        </p>
        <ul class="rise mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted" style="--rise-delay: 160ms" aria-label="Engineering focus">
          <!-- Each item carries its own leading dot, so a wrapped line never starts or ends on a separator -->
          <li
            v-for="item in positioning"
            :key="item"
            class="flex items-center gap-2 before:size-1.5 before:shrink-0 before:rounded-full before:bg-decor"
          >
            {{ item }}
          </li>
        </ul>
        <p class="rise mt-6 max-w-[60ch] text-lg" style="--rise-delay: 200ms">
          I've spent {{ years }}+ years building production software, from payment SDKs and checkout flows to backend
          APIs and operational dashboards.
        </p>

        <div class="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style="--rise-delay: 260ms">
          <div class="flex flex-wrap gap-2">
            <a :href="`mailto:${profile.email}`" class="btn-primary flex-1 sm:flex-none">
              <Fa icon="envelope" class="text-sm" aria-hidden="true" />
              Email me
            </a>
            <CopyEmailButton variant="icon" />
          </div>
          <a :href="profile.resumeUrl" target="_blank" rel="noopener" class="btn-secondary">
            View Resume
            <Fa icon="up-right-from-square" class="text-sm" aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
          <NuxtLink to="/about" class="group inline-flex min-h-11 items-center justify-center gap-2 font-bold text-link underline-offset-4 hover:text-heading hover:underline sm:ml-2">
            More About Me
            <Fa icon="arrow-right" class="nudge text-sm" aria-hidden="true" />
          </NuxtLink>
        </div>

        <div class="rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-1" style="--rise-delay: 300ms">
          <SocialLinks labelled class="-ml-2.5" />
          <p class="flex items-center gap-2 text-muted">
            <Fa icon="location-dot" aria-hidden="true" />
            {{ profile.location }}
          </p>
        </div>
      </div>

      <!-- Proof, set like a receipt: one headline figure, then line items -->
      <section class="rise @container card p-6 md:p-8" style="--rise-delay: 340ms" aria-label="Track record">
        <p class="figure text-[clamp(2.5rem,1.75rem+2.5vw,3.25rem)] text-heading lg:whitespace-nowrap">
          {{ lead.value }}
        </p>
        <p class="mt-3 text-pretty text-muted">{{ lead.label }}</p>
        <ul class="mt-6 border-t border-dashed border-line-strong">
          <li
            v-for="item in lines"
            :key="item.value"
            class="flex flex-col gap-1 border-b border-line py-3 last:border-b-0 last:pb-0 @md:flex-row @md:items-baseline @md:justify-between @md:gap-4"
          >
            <span class="figure shrink-0 text-lg text-heading">{{ item.value }}</span>
            <span class="text-sm text-pretty text-muted @md:text-right">{{ item.label }}</span>
          </li>
        </ul>
      </section>
    </div>
  </section>
</template>
