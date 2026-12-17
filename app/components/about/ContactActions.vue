<script setup lang="ts">
import { profile } from '~/data/profile'

const links = [
  { label: 'LinkedIn', href: profile.social.linkedin, icon: ['fab', 'linkedin'] },
  { label: 'GitHub', href: profile.social.github, icon: ['fab', 'github'] },
  { label: 'Resume', href: profile.resumeUrl, icon: ['far', 'file-lines'] },
]
</script>

<template>
  <AboutSection id="contact" title="Get in touch">
    <div v-reveal>
      <p class="max-w-[52ch] text-lg">
        Questions about my work, or want to compare notes on payments and frontend architecture? Email is the
        quickest way to reach me.
      </p>

      <!-- One clear action (email) with a copy fallback; everything else is a secondary link -->
      <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a :href="`mailto:${profile.email}`" class="btn-primary w-full sm:w-auto">
          <Fa icon="envelope" aria-hidden="true" />
          <span class="min-w-0 [overflow-wrap:anywhere]">{{ profile.email }}</span>
        </a>
        <CopyEmailButton />
      </div>

      <ul class="mt-5 flex flex-wrap gap-x-6 gap-y-1">
        <li v-for="link in links" :key="link.label">
          <a :href="link.href" target="_blank" rel="noopener" class="link inline-flex min-h-11 items-center gap-2">
            <Fa :icon="link.icon" aria-hidden="true" />
            {{ link.label }}
            <Fa icon="up-right-from-square" class="text-xs" aria-hidden="true" />
            <span class="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>

      <p class="mt-6 flex items-center gap-2 text-muted">
        <Fa icon="language" aria-hidden="true" />
        {{ profile.languages }}
      </p>
    </div>
  </AboutSection>
</template>
