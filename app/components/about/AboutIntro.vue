<script setup lang="ts">
import { profile } from '~/data/profile'

const years = useExperienceYears()
</script>

<template>
  <section aria-labelledby="about-title" class="container-page pt-10 pb-12 sm:pt-14 md:pb-16 lg:pt-20">
    <div class="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 *:min-w-0">
      <div>
        <p class="eyebrow">About</p>
        <h1 id="about-title" class="mt-3 text-page font-black tracking-tight">
          {{ profile.title }}
        </h1>
        <div class="mt-6 max-w-[68ch] space-y-4 text-lg">
          <p>
            I'm a Full-Stack Software Engineer with over {{ years }} years of professional experience building
            production software, mainly with JavaScript, TypeScript, Vue.js, Node.js and NestJS.
          </p>
          <p>
            I specialize in payment and subscription systems and the architecture behind them: reusable SDKs adopted
            across teams, checkout experiences on Stripe, PayPal and Klarna, and the backend services that power
            billing and subscriptions.
          </p>
          <p>
            I've served as interim lead of a seven-member engineering team, and I design custom AI agents and
            MCP-enabled workflows to support software delivery.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
          <p class="flex items-center gap-2 text-muted">
            <Fa icon="location-dot" aria-hidden="true" />
            {{ profile.location }}
          </p>
          <SocialLinks />
        </div>
      </div>

      <picture class="block overflow-hidden rounded-(--radius-card) border border-line bg-surface">
        <source
          type="image/webp"
          srcset="/images/me-480.webp 480w, /images/me-800.webp 800w, /images/me-1200.webp 1200w"
          sizes="(min-width: 64rem) 26rem, (min-width: 48rem) 20rem, 100vw"
        >
        <img
          src="/images/me-800.jpg"
          width="800"
          height="533"
          alt="Fadzil Jusri"
          class="aspect-[3/2] w-full object-cover"
          loading="lazy"
          decoding="async"
        >
      </picture>
    </div>
  </section>
</template>
