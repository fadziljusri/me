<script setup lang="ts">
import { profile } from '~/data/profile'
</script>

<template>
  <AboutSection id="contact" title="Get in touch">
    <ul class="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap *:min-w-0">
      <li class="col-span-2">
        <a :href="`mailto:${profile.email}`" class="btn-primary w-full sm:w-auto">
          <Fa icon="envelope" aria-hidden="true" />
          <span class="break-all">{{ profile.email }}</span>
        </a>
      </li>
      <li>
        <a :href="profile.social.linkedin" target="_blank" rel="noopener" class="btn-secondary w-full sm:w-auto">
          <Fa :icon="['fab', 'linkedin']" aria-hidden="true" />
          LinkedIn
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </li>
      <li>
        <a :href="profile.social.github" target="_blank" rel="noopener" class="btn-secondary w-full sm:w-auto">
          <Fa :icon="['fab', 'github']" aria-hidden="true" />
          GitHub
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </li>
      <li class="col-span-2">
        <a :href="profile.resumeUrl" target="_blank" rel="noopener" class="btn-secondary w-full sm:w-auto">
          <Fa icon="up-right-from-square" aria-hidden="true" />
          View Resume
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </li>
    </ul>
    <p class="mt-6 flex items-center gap-2 text-muted">
      <Fa icon="language" aria-hidden="true" />
      {{ profile.languages }}
    </p>
  </AboutSection>
</template>
