<script setup lang="ts">
import { profile } from '~/data/profile'

// `labelled` shows the network name beside the icon (Home hero); without it the links are icon-only
withDefaults(defineProps<{ labelled?: boolean }>(), { labelled: false })

const links = [
  { label: 'GitHub', href: profile.social.github, icon: ['fab', 'github'] },
  { label: 'LinkedIn', href: profile.social.linkedin, icon: ['fab', 'linkedin'] },
]
</script>

<template>
  <ul class="flex flex-wrap items-center gap-1">
    <li v-for="link in links" :key="link.label">
      <a
        :href="link.href"
        target="_blank"
        rel="noopener"
        class="rounded-(--radius-btn) text-muted transition-colors hover:bg-surface hover:text-heading"
        :class="labelled ? 'inline-flex min-h-11 items-center gap-2 px-2.5 font-bold' : 'grid size-11 place-items-center'"
      >
        <Fa :icon="link.icon" :class="labelled ? 'text-xl' : 'text-2xl'" aria-hidden="true" />
        <span :class="{ 'sr-only': !labelled }">{{ link.label }}</span>
        <span class="sr-only">(opens in a new tab)</span>
      </a>
    </li>
  </ul>
</template>
