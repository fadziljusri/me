<script setup lang="ts">
import { profile } from '~/data/profile'

const years = useExperienceYears()
</script>

<template>
  <section aria-labelledby="about-title" class="container-page pt-10 pb-12 sm:pt-14 md:pb-16 lg:pt-20">
    <div class="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,20rem)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16 *:min-w-0">
      <div>
        <p class="eyebrow rise">About {{ profile.name }}</p>
        <h1 id="about-title" class="rise mt-3 text-page font-black tracking-tight" style="--rise-delay: 60ms">
          Full-stack engineer working across frontend, backend and payments.
        </h1>
        <div class="rise mt-6 max-w-[68ch] space-y-4 text-lg" style="--rise-delay: 140ms">
          <p>
            I've spent over {{ years }} years building production software, mainly with JavaScript, TypeScript, Vue.js, Node.js and NestJS.
          </p>
          <p>
            I've worked on reusable payment SDKs adopted across teams, checkout experiences on Stripe, PayPal and
            Klarna, and the backend services behind billing and subscriptions.
          </p>
          <p>
            I've served as interim lead for seven full-stack engineers across teams, and I design custom AI agents and
            MCP-enabled workflows to support software delivery.
          </p>
        </div>
        <!-- Readers convinced by the intro can act here, without scrolling the whole page -->
        <div class="rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style="--rise-delay: 220ms">
          <a :href="`mailto:${profile.email}`" class="btn-primary">
            <Fa icon="envelope" class="text-sm" aria-hidden="true" />
            Email me
          </a>
          <a :href="profile.resumeUrl" target="_blank" rel="noopener" class="btn-secondary">
            View Resume
            <Fa icon="up-right-from-square" class="text-sm" aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
          <p class="flex items-center gap-2 text-muted sm:ml-2">
            <Fa icon="location-dot" aria-hidden="true" />
            {{ profile.location }}
          </p>
        </div>
      </div>

      <!-- On phones the portrait leads; from md it sits beside the text -->
      <HalftonePortrait class="order-first md:order-none" />
    </div>
  </section>
</template>
